export interface ShareCardOptions {
  mode: 'daily' | 'streak';
  playerName: string;
  dateLabel: string;
  dateKey?: string;
  dailyCompleted?: boolean;
  pitch: string;
  streak: number;
  points: number;
  correctCount: number;
  ballsJudged: number;
  livesBurnt: number;
  ballOutcomes: boolean[];
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Renders a crisp PNG scorecard image suitable for sharing to WhatsApp / social apps.
 */
export async function generateShareCardBlob(opts: ShareCardOptions): Promise<Blob | null> {
  const shownBalls = opts.ballOutcomes.length > 18 ? opts.ballOutcomes.slice(-12) : opts.ballOutcomes;
  const rowsCount = Math.max(1, Math.ceil(shownBalls.length / 6));
  const width = 720;
  const height = 384 + rowsCount * 54 + (opts.ballOutcomes.length > 18 ? 26 : 0);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#0f172a');
  bg.addColorStop(0.55, '#064e3b');
  bg.addColorStop(1, '#0f172a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Outer border frame
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, 14, 14, width - 28, height - 28, 22);
  ctx.stroke();

  // Header brand
  ctx.fillStyle = '#facc15';
  ctx.font = '800 22px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('🏏 HOWZAT UMPIRE', 42, 62);

  // Mode badge
  const pitchLabel = opts.pitch.charAt(0).toUpperCase() + opts.pitch.slice(1);
  const badgeText =
    opts.mode === 'daily'
      ? `DAILY · ${opts.dateKey ?? ''}`
      : `STREAK · ${pitchLabel.toUpperCase()} PITCH`;
  ctx.font = '700 16px system-ui, -apple-system, sans-serif';
  const badgeW = ctx.measureText(badgeText).width + 28;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  drawRoundedRect(ctx, width - 42 - badgeW, 38, badgeW, 34, 17);
  ctx.fill();
  ctx.fillStyle = '#e2e8f0';
  ctx.textAlign = 'center';
  ctx.fillText(badgeText, width - 42 - badgeW / 2, 60);

  // Player name & date sub-header
  ctx.textAlign = 'left';
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '700 18px system-ui, -apple-system, sans-serif';
  ctx.fillText(`👤 ${opts.playerName}   •   📅 ${opts.dateLabel}`, 42, 98);

  // Hero stat line
  const acc = opts.ballsJudged > 0 ? Math.round((opts.correctCount / opts.ballsJudged) * 100) : 0;
  ctx.textAlign = 'left';
  if (opts.mode === 'daily') {
    ctx.fillStyle = opts.dailyCompleted ? '#4ade80' : '#f87171';
    ctx.font = '900 38px system-ui, -apple-system, sans-serif';
    ctx.fillText(opts.dailyCompleted ? 'CHALLENGE COMPLETED!' : 'CHALLENGE FAILED', 42, 154);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      `Accuracy: ${opts.correctCount}/${opts.ballsJudged} (${acc}%)   •   Points: ${opts.points}`,
      42,
      200
    );
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 44px system-ui, -apple-system, sans-serif';
    ctx.fillText(`🔥 STREAK: ${opts.streak}`, 42, 158);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(`Points: ${opts.points}   •   Lives Burnt: ${opts.livesBurnt}`, 42, 202);
  }

  // Divider
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(42, 230);
  ctx.lineTo(width - 42, 230);
  ctx.stroke();

  // Ball-by-ball Wordle grid
  let gridStartY = 258;
  if (opts.ballOutcomes.length > 18) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 16px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`Last 12 of ${opts.ballOutcomes.length} balls`, width / 2, gridStartY);
    gridStartY += 26;
  }

  const tileSize = 42;
  const tileGap = 12;
  for (let r = 0; r < rowsCount; r++) {
    const slice = shownBalls.slice(r * 6, r * 6 + 6);
    const rowWidth = slice.length * tileSize + (slice.length - 1) * tileGap;
    const startX = (width - rowWidth) / 2;
    const y = gridStartY + r * (tileSize + tileGap);
    slice.forEach((ok, idx) => {
      const x = startX + idx * (tileSize + tileGap);
      ctx.fillStyle = ok ? '#10b981' : '#ef4444';
      drawRoundedRect(ctx, x, y, tileSize, tileSize, 10);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 22px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(ok ? '✓' : '✗', x + tileSize / 2, y + 29);
    });
  }

  // Bottom-left tagline
  const footerText =
    opts.mode === 'streak'
      ? 'Can you beat my streak?  •  Howzat Umpire'
      : 'Can you beat my call?  •  Howzat Umpire';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 15px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(footerText, 42, height - 34);

  // Bottom-right signature
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 12px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('Official Call by', width - 42, height - 56);

  ctx.fillStyle = '#fde68a';
  ctx.font = 'italic 700 26px "Brush Script MT", "Segoe Script", "Snell Roundhand", cursive';
  ctx.fillText('Siddu', width - 42, height - 30);

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'));
}
