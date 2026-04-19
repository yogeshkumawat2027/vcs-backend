
const fs = require("fs").promises;
const path = require("path");

const {s3 , S3_BUCKET} = require("../config/aws-config");

async function pushRepo(){
     const repoPath = path.resolve(process.cwd() , ".apnaGit");
     const commitsPath = path.join(repoPath , "commits");

     try{
         const commitDirs = await fs.readdir(commitsPath);
         for(const commitDir of commitDirs){
             const commitPath = path.join(commitsPath , commitDir);
             const files = await fs.readdir(commitPath);
          //    console.log("CommitDir:", commitDir);

             for(const file of files){
               const filePath = path.join(commitPath , file);
               const fileContent = await fs.readFile(filePath);
               // console.log("File:", file);
               const params = {
                    Bucket : S3_BUCKET,
                    Key : `commits/${commitDir}/${file}`,
                    Body : fileContent
               };
               // console.log("Uploading Key:", `commits/${commitDir}/${file}`);

               await s3.upload(params).promise();
             }
         }
         console.log("All commits pushed to s3.");
     }catch(err){
          console.error("Error to pushing to s3" , err);
     }
}
module.exports = { pushRepo };