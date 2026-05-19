using QRCoder;
using System.Drawing;
using System.Drawing.Imaging;
using System.IO;

namespace EventFlow.API.Helpers
{
    public static class QrCodeHelper
    {
        public static string GenerateQrCode(string text)
        {
            using var qrGenerator = new QRCodeGenerator();
            using var qrCodeData = qrGenerator.CreateQrCode(text, QRCodeGenerator.ECCLevel.Q);
            using var qrCode = new QRCode(qrCodeData);

            using var bitmap = qrCode.GetGraphic(20);
            using var stream = new MemoryStream();

            bitmap.Save(stream, ImageFormat.Png);

            return Convert.ToBase64String(stream.ToArray());
        }
    }
}