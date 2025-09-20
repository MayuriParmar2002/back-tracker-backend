const fs = require('fs');


function removeLocalFile(path) {
    if (!path) return;
    fs.unlink(path, (err) => {
        if (err) console.warn('Failed to delete local file', path, err.message);
    });
}


module.exports = { removeLocalFile };