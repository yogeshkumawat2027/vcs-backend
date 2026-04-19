const fs = require('fs').promises;
const path = require("path");


async function initRepo(){
    const repoPath = path.resolve(process.cwd(), ".apnaGit");
    const commitsPath = path.join(repoPath , "commits");

    console.log(repoPath);        // D:\Version Control system\backend\.apnaGit 
    console.log(commitsPath);     // D:\Version Control system\backend\.apnaGit\commits

    try{
       await fs.mkdir(repoPath , { recursive : true });
       await fs.mkdir(commitsPath , { recursive : true});
       await fs.writeFile(
        path.join(repoPath , "config.json"),
        JSON.stringify({ bucket : process.env.S3_BUCKET })
       );
       console.log("Repository initialized!");
    }catch(err){
        console.error("Error initialising repository" , err);
    }
}



module.exports = { initRepo };