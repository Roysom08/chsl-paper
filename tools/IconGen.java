import java.awt.*;
import java.awt.geom.*;
import java.awt.image.BufferedImage;
import java.io.File;
import javax.imageio.ImageIO;

/** Renders the legacy launcher icon PNGs (ink tile + paper document glyph). */
public class IconGen {
    static final Color INK = new Color(0x14, 0x12, 0x0F);
    static final Color PAPER = new Color(0xF7, 0xF4, 0xEE);

    public static void main(String[] args) throws Exception {
        int[][] sizes = {{48, 1}, {72, 2}, {96, 3}, {144, 4}, {192, 5}};
        String[] dirs = {"mdpi", "hdpi", "xhdpi", "xxhdpi", "xxxhdpi"};
        for (int i = 0; i < sizes.length; i++) {
            File dir = new File("app/res/mipmap-" + dirs[i]);
            dir.mkdirs();
            BufferedImage img = render(sizes[i][0]);
            ImageIO.write(img, "png", new File(dir, "ic_launcher.png"));
        }
        System.out.println("icons written");
    }

    static BufferedImage render(int S) {
        BufferedImage img = new BufferedImage(S, S, BufferedImage.TYPE_INT_ARGB);
        Graphics2D g = img.createGraphics();
        g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
        g.setRenderingHint(RenderingHints.KEY_STROKE_CONTROL, RenderingHints.VALUE_STROKE_PURE);
        g.setRenderingHint(RenderingHints.KEY_RENDERING, RenderingHints.VALUE_RENDER_QUALITY);

        float pad = S * 0.0f;
        float rad = S * 0.22f;
        g.setColor(INK);
        g.fill(new RoundRectangle2D.Float(pad, pad, S - pad * 2, S - pad * 2, rad, rad));

        // document glyph, proportions matched to the adaptive vector
        float u = S / 108f;
        float x0 = 38 * u, y0 = 29 * u, x1 = 71 * u, y1 = 79 * u;
        float fold = 10.6f * u;
        g.setColor(PAPER);
        g.setStroke(new BasicStroke(Math.max(1.5f, 3.1f * u), BasicStroke.CAP_ROUND, BasicStroke.JOIN_ROUND));

        Path2D.Float doc = new Path2D.Float();
        doc.moveTo(x0, y0);
        doc.lineTo(x1 - fold, y0);
        doc.lineTo(x1, y0 + fold);
        doc.lineTo(x1, y1);
        doc.lineTo(x0, y1);
        doc.closePath();
        g.draw(doc);

        Path2D.Float corner = new Path2D.Float();
        corner.moveTo(x1 - fold, y0);
        corner.lineTo(x1 - fold, y0 + fold);
        corner.lineTo(x1, y0 + fold);
        g.draw(corner);

        g.setStroke(new BasicStroke(Math.max(1.5f, 3.1f * u), BasicStroke.CAP_ROUND, BasicStroke.JOIN_ROUND));
        g.draw(new Line2D.Float(45 * u, 49 * u, 64 * u, 49 * u));
        g.draw(new Line2D.Float(45 * u, 57 * u, 57 * u, 57 * u));

        g.dispose();
        return img;
    }
}
