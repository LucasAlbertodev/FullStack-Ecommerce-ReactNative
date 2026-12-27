import { Request } from "express";

export interface TypedRequest<T> extends Request {
  [x: string]: any;
  cleanBody?: T;
}