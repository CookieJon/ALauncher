import fs from 'fs';
import path from 'path';

const root = path.resolve('./');
const vendorDir = path.join(root, 'src', 'vendor', 'ionic');
const ionicDir = path.join(root, 'node_modules', '@ionic', 'core', 'dist', 'ionic');

function copyDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Copied ${entry.name} to ${destPath}`);
    }
  }
}

if (fs.existsSync(vendorDir)) {
  fs.rmSync(vendorDir, { recursive: true, force: true });
}

copyDir(ionicDir, vendorDir);
