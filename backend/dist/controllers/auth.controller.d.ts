import { type Request, type Response } from "express";
declare const signup: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const getUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const deleteUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare function login(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export { getUser, signup, deleteUser, login };
//# sourceMappingURL=auth.controller.d.ts.map