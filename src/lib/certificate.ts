export type CertificateDetails = { name: string; problems: number; patterns: number; date: Date };

/** Draws the certificate (landscape, 1600 × 1130) onto the canvas. */
export function drawCertificate(canvas: HTMLCanvasElement, { name, problems, patterns, date }: CertificateDetails) {
  const W = 1600;
  const H = 1130;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const display = getComputedStyle(document.body).fontFamily || "sans-serif";
  const write = (text: string, y: number, font: string, color: string) => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(text, W / 2, y, W - 240);
  };

  ctx.fillStyle = "#f6f4ee";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#1f4d3a";
  ctx.lineWidth = 10;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.lineWidth = 2;
  ctx.strokeRect(64, 64, W - 128, H - 128);
  ctx.textAlign = "center";

  write("Btechverse", 190, `700 46px ${display}`, "#1f4d3a");
  write("Certificate of Completion", 330, "italic 84px Georgia, serif", "#08110e");
  write("This is to certify that", 440, `400 30px ${display}`, "#4c5a53");
  write(name, 560, "italic 96px Georgia, serif", "#1f4d3a");
  ctx.fillStyle = "#1f4d3a";
  ctx.fillRect(W / 2 - 340, 600, 680, 2);
  write("has completed the Btechverse Premium DSA Sheet", 690, `400 34px ${display}`, "#08110e");
  write(`${problems} problems across ${patterns} patterns`, 745, `600 34px ${display}`, "#08110e");
  write(date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }), 900, `600 30px ${display}`, "#08110e");
  write("Progress is marked by the student  •  btechverse.online", 1010, `400 24px ${display}`, "#4c5a53");
}
