import { AxiosResponse } from "axios";
import { BookInterface } from "../../types/books.types";
import { ResponseType } from "../../utils/response.util";
import { toast } from "react-toastify";
import server from "../../utils/axios.util";
import { HistoryLoaderData } from "../history/history.loader";

export type HomeLoaderData = {
  books: Pick<
    BookInterface,
    "title" | "coverImageUrl" | "isbn" | "summary" | "authors" | "rating"
  >[];
  history: HistoryLoaderData;
};

export default function homeLoader(): Promise<{
  books: Pick<
    BookInterface,
    "title" | "coverImageUrl" | "isbn" | "summary" | "authors" | "rating"
  >[];
  history: HistoryLoaderData;
}> {
  return new Promise((resolve): void => {
    Promise.allSettled([
      server.get(
        "/api/book/recommended"
      ) as Promise<
        AxiosResponse<
          ResponseType<{
            books: Pick<
              BookInterface,
              "title" | "coverImageUrl" | "isbn" | "summary" | "authors" | "rating"
            >[];
          }>
        >
      >,
      server.post(
        "/api/book/history"
      ) as Promise<AxiosResponse<ResponseType<HistoryLoaderData>>>,
    ])
      .then(([recommendedResult, historyResult]): void => {
        let books: Pick<
          BookInterface,
          "title" | "coverImageUrl" | "isbn" | "summary" | "authors" | "rating"
        >[] = [];
        let history: HistoryLoaderData = [];

        if (recommendedResult.status === "fulfilled") {
          const { data } = recommendedResult.value;
          if (!data.success) {
            data.errors.forEach((error: string): void => {
              toast.error(error);
            });
          } else {
            books = data.data?.books ?? [];
          }
        }

        if (historyResult.status === "fulfilled") {
          const { data } = historyResult.value;
          if (data.success && data.data) {
            history = data.data;
          }
        }

        resolve({
          books,
          history,
        });
      })
      .catch((error: unknown): void => {
        console.error(error);
        resolve({
          books: [],
          history: [],
        });
      });
  });
}
