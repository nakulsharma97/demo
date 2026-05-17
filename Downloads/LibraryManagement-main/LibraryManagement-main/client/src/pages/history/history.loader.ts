import { type LoaderFunction } from "react-router-dom";
import server from "../../utils/axios.util";
import { AxiosResponse } from "axios";
import { ResponseType } from "../../utils/response.util";
import { BookInterface } from "../../types/books.types";
import { IssueStatus } from "../../types/issue.types";
import { toast } from "react-toastify";

export type HistoryLoaderData = {
  _id: string;
  book: BookInterface;
  issueDate: Date;
  dueDate: Date;
  returnDate: Date;
  fineAmount: number;
  status: IssueStatus;
}[];

const historyLoader: LoaderFunction = (): Promise<
  Response | HistoryLoaderData
> => {
  return new Promise(
    (
      resolve: (value: Response | HistoryLoaderData) => void,
      _reject: (reason?: unknown) => void
    ): void => {
      server
        .post("/api/book/history")
        .then(
          ({ data }: AxiosResponse<ResponseType<HistoryLoaderData>>): void => {
            if (!data.success) {
              data.errors.forEach((error: string): void => {
                toast.error(error);
              });
              resolve([]);
              return;
            }
            if (!data.data) {
              resolve([]);
              return;
            }
            resolve(data.data);
          }
        )
        .catch((error: unknown): void => {
          console.error(error);
          resolve([]);
        });
    }
  );
};

export default historyLoader;
