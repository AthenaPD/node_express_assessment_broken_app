const fs = require('fs');
const readline = require('readline');
const axios = require('axios');

async function getContent(fileName) {
    const fileStream = fs.createReadStream(fileName, 'utf8', function(err, data) {
        if (err) {
            console.log(`Error reading ${fileName}\n`, err);
            process.kill(1);
        }
    });

    const lines = readline.createInterface({
        input: fileStream,
        crlfDelay: Infinity
    });

    for await (const line of lines) {
        saveContent(line);
    }
}

function saveContent(url) {
    axios.get(url)
    .then(resp => {
        const outFileName = url.split('/')[2];
        writeToFile(outFileName, resp.data);
    })
    .catch(err => console.log(`Couldn't download ${url}\n Error: ${err.message}`));
}

function writeToFile(fileName, content) {
    fs.writeFile(fileName, content, 'utf8', err => {
        if (err) {
            console.log(`Error: couldn't write to ${fileName}.\n ${err.message}`);
            process.kill(1);
        }
        console.log(`Wrote to ${fileName}`);
    });
}

getContent(process.argv[2]);