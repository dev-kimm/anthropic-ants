import {
  ANTS_CONTRACT_ADDRESS,
  ANTS_LOGO_URL,
  formatCompactUsd,
  formatFullUsd,
  WealthProjection,
} from './antsLogic';

function loadLogoImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function downloadExecutivePassPng(params: {
  handle: string;
  targetMarketCap: number;
  projection: WealthProjection;
}): Promise<boolean> {
  if (typeof document === 'undefined') return false;

  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  // Executive Pinstripe Navy Background
  ctx.fillStyle = '#0B132B';
  ctx.fillRect(0, 0, width, height);

  // Subtle vertical pinstripes
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 1;
  for (let x = 24; x < width; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // Outer frame border
  ctx.strokeStyle = 'rgba(248, 246, 240, 0.2)';
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, width - 56, height - 56);

  // Top Terracotta accent strip
  ctx.fillStyle = '#D94E28';
  ctx.fillRect(28, 28, width - 56, 8);

  // Header metadata
  ctx.fillStyle = '#D94E28';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('ANTHROPIC ($ANTS) · EXECUTIVE FLOOR CREDENTIAL', 64, 86);

  ctx.fillStyle = 'rgba(248, 246, 240, 0.65)';
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(`BADGE ${params.projection.corporateRank.badgeCode}`, width - 64, 86);
  ctx.textAlign = 'left';

  // Hairline divider
  ctx.strokeStyle = 'rgba(248, 246, 240, 0.14)';
  ctx.beginPath();
  ctx.moveTo(64, 108);
  ctx.lineTo(width - 64, 108);
  ctx.stroke();

  // Official Logo portrait on right
  const logoImg = await loadLogoImage(ANTS_LOGO_URL);
  const portraitSize = 210;
  const portraitX = width - 64 - portraitSize;
  const portraitY = 144;

  ctx.fillStyle = '#F8F6F0';
  ctx.fillRect(portraitX - 6, portraitY - 6, portraitSize + 12, portraitSize + 12);
  if (logoImg) {
    ctx.drawImage(logoImg, portraitX, portraitY, portraitSize, portraitSize);
  } else {
    ctx.fillStyle = '#D94E28';
    ctx.fillRect(portraitX, portraitY, portraitSize, portraitSize);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 72px sans-serif';
    ctx.fillText('A\\', portraitX + 64, portraitY + 130);
  }

  // Associate Handle
  const cleanHandle = params.handle.trim() || '@ColonyAssociate';
  ctx.fillStyle = 'rgba(248, 246, 240, 0.68)';
  ctx.font = 'bold 20px monospace';
  ctx.fillText(`ASSOCIATE: ${cleanHandle.toUpperCase()}`, 64, 170);

  // Corporate Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 50px sans-serif';
  ctx.fillText(params.projection.corporateRank.title, 64, 236);

  // Department
  ctx.fillStyle = '#93C5FD';
  ctx.font = '600 22px monospace';
  ctx.fillText(params.projection.corporateRank.department, 64, 276);

  // Projected Value Box
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(64, 314, 780, 148);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.strokeRect(64, 314, 780, 148);

  ctx.fillStyle = 'rgba(248, 246, 240, 0.65)';
  ctx.font = 'bold 16px monospace';
  ctx.fillText(`PROJECTED PORTFOLIO AT ${formatCompactUsd(params.targetMarketCap)} MCAP`, 92, 354);

  ctx.fillStyle = '#10B981';
  ctx.font = 'bold 60px monospace';
  ctx.fillText(formatFullUsd(params.projection.projectedValueUsd), 92, 424);

  ctx.fillStyle = '#D94E28';
  ctx.font = 'bold 22px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(`${params.projection.multiplier.toFixed(1)}x MULTIPLE`, 816, 424);
  ctx.textAlign = 'left';

  // Footer details
  ctx.strokeStyle = 'rgba(248, 246, 240, 0.14)';
  ctx.beginPath();
  ctx.moveTo(64, 514);
  ctx.lineTo(width - 64, 514);
  ctx.stroke();

  ctx.fillStyle = '#F8F6F0';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('“TINY ANTS. MASSIVE EGOS.” — Solana / PumpSwap', 64, 556);

  ctx.fillStyle = 'rgba(248, 246, 240, 0.6)';
  ctx.font = '15px monospace';
  ctx.fillText(`CA: ${ANTS_CONTRACT_ADDRESS}`, 64, 586);

  const link = document.createElement('a');
  const safeFileHandle = cleanHandle.replace(/[^a-zA-Z0-9_-]/g, '') || 'associate';
  link.download = `ANTS-Executive-Pass-${safeFileHandle}.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}
