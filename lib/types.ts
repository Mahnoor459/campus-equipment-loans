export type Resource = {id:string;name:string;category:string;description:string;totalUnits:number;availableUnits:number;location?:string;icon?:string};
export type Booking = {id:string;resourceId:string;quantity:number;status:string;createdAt:string;resource?:Resource;optimistic?:boolean};
export type PageResult = {data:Resource[];meta:{page:number;limit:number;total:number;totalPages:number}};
