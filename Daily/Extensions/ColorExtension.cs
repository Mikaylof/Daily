using System.Drawing;


namespace Daily.Extensions
{
    public static class ColorExtension
    {
        public static Color FromHexString(this Color color, string hexString)
        {
            if(string.IsNullOrWhiteSpace(hexString))
                throw new ArgumentException("string can't be null or empty");

            hexString = hexString.Replace("#", "");

            if (hexString.Length < 6 || hexString.Length > 6)
                throw new ArgumentException("the color code length can't be different than 6");

            int red = Convert.ToInt32(hexString.Substring(0, 2), 16);
            int green = Convert.ToInt32(hexString.Substring(2, 2), 16);
            int blue = Convert.ToInt32(hexString.Substring(4, 2), 16);
            
            return Color.FromArgb(red, green, blue);   
        }

        public static string ToHexString(this Color color)
        {
            return $"#{color.R.ToString("X2")}{color.G.ToString("X2")}{color.B.ToString("X2")}";
        }

        /// <summary>
        /// Creates color with corrected brightness.
        /// </summary>
        /// <param name="color">Color to correct.</param>
        /// <param name="correctionFactor">The brightness correction factor. Must be between -1 and 1. 
        /// Negative values produce darker colors.</param>
        /// <returns>
        /// Corrected <see cref="Color"/> structure.
        /// </returns>
        public static Color ChangeColorBrightness(this Color color, float correctionFactor)
        {
            float red = (float)color.R;
            float green = (float)color.G;
            float blue = (float)color.B;

            if (correctionFactor < 0)
            {
                correctionFactor = 1 + correctionFactor;
                red *= correctionFactor;
                green *= correctionFactor;
                blue *= correctionFactor;
            }
            else
            {
                red = (255 - red) * correctionFactor + red;
                green = (255 - green) * correctionFactor + green;
                blue = (255 - blue) * correctionFactor + blue;
            }

            return Color.FromArgb(color.A, (int)red, (int)green, (int)blue);
        }
    }
}
