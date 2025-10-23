const fs = require('fs');
const path = require('path');

const sourceDir = process.argv[2];
const destDir = process.argv[3];

if (!sourceDir || !destDir) {
    console.log("Please provide both source and destination directories");
    console.log("Example: node fileBackup.js ./source ./backup");
    process.exit(1);
}

const fullSourcePath = path.resolve(sourceDir);
const fullDestPath = path.resolve(destDir);

if (!fs.existsSync(fullSourcePath)) {
    console.log("Souce directory does not exit");
    process.exit(1);
}

if (!fs.existsSync(fullDestPath)) {
    console.log(`Destination directory does not exist. Creating ${fullDestPath}`);
    fs.mkdirSync(fullDestPath)
}

const copyFiles = () => {
    const files = fs.readdirSync(fullSourcePath);

    files.forEach(file => {
        const sourceFile = path.join(fullSourcePath, file)
        const destFile = path.join(fullDestPath, file);

        fs.copyFileSync(sourceFile, destFile)
        console.log(`Copied: ${file}`);
    });

    console.log("Backup complete");
}

copyFiles();