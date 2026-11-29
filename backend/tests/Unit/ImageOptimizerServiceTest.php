<?php

namespace Tests\Unit;

use App\Services\ImageOptimizerService;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ImageOptimizerServiceTest extends TestCase
{
    public function test_image_optimizer_generates_webp_thumbnail_via_gd(): void
    {
        if (!function_exists('imagecreatetruecolor') || !function_exists('imagewebp')) {
            $this->markTestSkipped('PHP GD WebP support is unavailable.');
        }

        Storage::fake('public');

        $img = imagecreatetruecolor(1400, 900);
        ob_start();
        imagejpeg($img, null, 85);
        $jpegBinary = ob_get_clean();
        imagedestroy($img);

        Storage::disk('public')->put('projects/media/sample-architecture.jpg', $jpegBinary);

        $optimizer = new ImageOptimizerService();
        $thumbPath = $optimizer->generateThumbnail('projects/media/sample-architecture.jpg', 'public', 800);

        $this->assertNotNull($thumbPath);
        Storage::disk('public')->assertExists($thumbPath);
    }
}
