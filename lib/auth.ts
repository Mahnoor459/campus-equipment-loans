import 'server-only';
import type {NextAuthOptions} from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import {apiFetch} from './api';
export const authOptions:NextAuthOptions={
 secret:process.env.NEXTAUTH_SECRET,
 session:{strategy:'jwt'},
 pages:{signIn:'/login'},
 providers:[CredentialsProvider({
  name:'Campus account',
  credentials:{username:{label:'Username',type:'text'},password:{label:'Password',type:'password'}},
  async authorize(credentials){
   if(!credentials?.username||!credentials.password)return null;
   try{
    const response=await apiFetch<{accessToken:string;user:{id?:string;_id?:string;username?:string;name?:string;role:'student'|'staff'}}>('/api/v1/auth/login',{method:'POST',body:JSON.stringify({username:credentials.username,password:credentials.password}),cache:'no-store'});
    const user=response.user;
    if(!response.accessToken||!['student','staff'].includes(user.role))return null;
    return {id:String(user.id??user._id??user.username??credentials.username),name:user.name??user.username??credentials.username,role:user.role,accessToken:response.accessToken};
   }catch{return null;}
  }
 })],
 callbacks:{
  async jwt({token,user}){if(user){token.id=user.id;token.role=user.role;token.accessToken=user.accessToken;}return token;},
  async session({session,token}){session.user.id=token.id;session.user.role=token.role;return session;}
 }
};
