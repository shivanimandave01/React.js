import conf from "../Conf/conf";
import { Client,Databases,ID,Storage,Query } from "appwrite";

export class Service {
    client = new Client();
    databases;
    bucket;
    constructor(){
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }
    async createpost({title,slug,content,featuredImage,status,userId}){
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,{
                    title,
                    content,
                    featuredImage,
                    status,
                    userId,
                })
        } catch (error) {
            return console.log("Appwrite Service Error:: createpost :: error ",error);
        }
    }
    async updatepost(slug,{title,content,featuredImage,status}){
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,{
                    title,
                    content,
                    featuredImage,
                    status,
                }
            )
        } catch (error) {
             return console.log("Appwrite Service Error:: createpost :: error ",error);
        }
    }
    async deletepost(slug){
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
            )
            return true;
        } catch (error) {
            return console.log("Appwrite Service Error:: createpost :: error ",error);
        }
    }
    async getpost(slug){
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
            )
        } catch (error) {
            console.log("Appwrite Service Error:: createpost :: error ",error);
            return false;
        }
    }
    async getposts(queries=[Query.equal("status","active")]){
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                queries,
            )
        } catch (error) {
             console.log("Appwrite Service Error:: createpost :: error ",error);
             return false;
        }
    }
    //file upload service

    async uploadFile(file){
        try {
           return await this.bucket.createFile(
            conf.appwriteBucketId,
            ID.unique(),
            file,
           )
        } catch (error) {
            console.log("Appwrite Service Error:: createpost :: error ",error);
             return false;
        }
    }
    async deletefile(fileId){
        try {
            return await this.bucket.deleteFile(
                conf.appwriteBucketId,
                fileId
                )
                return true;
        } catch (error) {
            console.log("Appwrite Service Error:: createpost :: error ",error);
             return false;
        }
    }
    getfilePreview(fileId){
        return this.bucket.getFilePreview(
            conf.appwriteBucketId,
            fileId,
        )
    }
}

const service = new Service();

export default service
