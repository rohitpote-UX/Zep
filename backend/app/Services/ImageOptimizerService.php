<?php

namespace App\Services;

use Illuminate\Support\Facades\Storage;
use Throwable;

final class ImageOptimizerService
{
    /**
     * Generates an optimized WebP thumbnail alongside an uploaded image using PHP GD.
     * Returns the relative storage path of the generated thumbnail, or null if unsupported.
     */
    public function generateThumbnail(string $sourcePath, ?string $disk = null, int $maxWidth = 960): ?string
    {
        if (!function_exists('imagecreatetruecolor') || !function_exists('imagewebp')) {
            return null;
        }

        $diskName = $disk ?? (string) config('zep.media_disk', 'public');
        $storage = Storage::disk($diskName);

        if (!$storage->exists($sourcePath)) {
            return null;
        }

        try {
            $binary = $storage->get($sourcePath);
            if ($binary === null || $binary === '') {
                return null;
            }

            $sourceImage = @imagecreatefromstring($binary);
            if ($sourceImage === false) {
                return null;
            }

            $origWidth = imagesx($sourceImage);
            $origHeight = imagesy($sourceImage);

            if ($origWidth <= 0 || $origHeight <= 0) {
                imagedestroy($sourceImage);
                return null;
            }

            $targetImage = $sourceImage;
            if ($origWidth > $maxWidth) {
                $targetHeight = (int) round(($origHeight / $origWidth) * $maxWidth);
                $scaled = imagescale($sourceImage, $maxWidth, max(1, $targetHeight), IMG_BICUBIC);
                if ($scaled !== false) {
                    $targetImage = $scaled;
                }
            }

            ob_start();
            $encoded = imagewebp($targetImage, null, 82);
            $webpBinary = ob_get_clean();

            if ($targetImage !== $sourceImage) {
                imagedestroy($targetImage);
            }
            imagedestroy($sourceImage);

            if (!$encoded || $webpBinary === false || $webpBinary === '') {
                return null;
            }

            $pathInfo = pathinfo($sourcePath);
            $dir = ($pathInfo['dirname'] ?? '.') !== '.' ? $pathInfo['dirname'].'/' : '';
            $thumbPath = $dir.'thumbs/'.$pathInfo['filename'].'-thumb.webp';

            $storage->put($thumbPath, $webpBinary, ['visibility' => 'public']);

            return $thumbPath;
        } catch (Throwable) {
            return null;
        }
    }
}
