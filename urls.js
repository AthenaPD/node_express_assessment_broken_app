const fsPromises = require('fs/promises');
const axios = require('axios');
const fs = require('fs');

async function getContent(fileName) {
    try {
        const urls = await fsPromises.readFile(fileName, 'utf8');
        urlsArr = urls.split('\n');
        saveContent(urlsArr);
    } catch (err) {
        console.error(`Error reading ${fileName}\n`, err);
        throw err;
    }
}

async function saveContent(urls) {
    const requests = urls.map(url => axios.get(url));
    
    Promise.allSettled(requests)
    .then(resps => {
        resps.forEach((resp, idx) => {
            if (resp.status === 'fulfilled') {
                const outFileName = resp.value.config.url.split('/')[2];
                writeToFile(outFileName, resp.value.data);
            } else {
                console.log(`Couldn't download page\n Error: ${resp.reason}`);
            }
        });
    })
    .catch(err => console.log(`An unexpected error occured: ${err}`));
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