import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.util.zip.CRC32;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;
import java.util.zip.ZipOutputStream;

/**
 * Rewrites an APK so every entry name uses forward slashes.
 * aapt2 on Windows writes asset paths as "assets/questions\2021.json",
 * which Android cannot resolve, so the names are normalised here.
 */
public class ZipFix {
    public static void main(String[] args) throws Exception {
        File in = new File(args[0]);
        File out = new File(args[1]);
        ZipInputStream zis = new ZipInputStream(new FileInputStream(in));
        ZipOutputStream zos = new ZipOutputStream(new FileOutputStream(out));
        byte[] buf = new byte[8192];
        ZipEntry e;
        int fixed = 0;
        while ((e = zis.getNextEntry()) != null) {
            String name = e.getName().replace('\\', '/');
            if (!name.equals(e.getName())) fixed++;
            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            int n;
            while ((n = zis.read(buf)) > 0) bos.write(buf, 0, n);
            byte[] data = bos.toByteArray();

            ZipEntry copy = new ZipEntry(name);
            copy.setTime(0L);
            if (e.getMethod() == ZipEntry.STORED) {
                CRC32 crc = new CRC32();
                crc.update(data);
                copy.setMethod(ZipEntry.STORED);
                copy.setSize(data.length);
                copy.setCompressedSize(data.length);
                copy.setCrc(crc.getValue());
            } else {
                copy.setMethod(ZipEntry.DEFLATED);
            }
            zos.putNextEntry(copy);
            zos.write(data);
            zos.closeEntry();
        }
        zos.close();
        zis.close();
        System.out.println("normalised " + fixed + " entry names");
    }
}
