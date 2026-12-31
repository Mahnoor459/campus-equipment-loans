import type {DefaultSession} from 'next-auth';
import type {DefaultJWT} from 'next-auth/jwt';
declare module 'next-auth' {
 interface Session { user: {id:string; role:'student'|'staff'} & DefaultSession['user']; accessToken?:string; }
 interface User {role:'student'|'staff'; accessToken:string}
}
declare module 'next-auth/jwt' {
 interface JWT extends DefaultJWT {id:string; role:'student'|'staff';accessToken:string}
}
