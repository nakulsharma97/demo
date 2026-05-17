import { AxiosResponse } from "axios";
import { toast } from "react-toastify";
import server from "../../../utils/axios.util";
import { BookInterface } from "../../../types/books.types";
import { ResponseType } from "../../../utils/response.util";
import { LoaderFunction, LoaderFunctionArgs } from "react-router-dom";

const ISBNBookLoader: LoaderFunction = ({
  params,
}: LoaderFunctionArgs): Promise<
  | Response
  | {
      book:
        | (BookInterface & {
            available: boolean;
            alreadyBorrowed: boolean | null;
          })
        | null;
    }
> => {
  return new Promise<
    | Response
    | {
        book:
          | (BookInterface & {
              available: boolean;
              alreadyBorrowed: boolean | null;
            })
          | null;
      }
  >(
    (
      resolve: (
        value:
          | Response
          | {
              book:
                | (BookInterface & {
                    available: boolean;
                    alreadyBorrowed: boolean | null;
                  })
                | null;
            }
      ) => void,
      _reject: (reason?: unknown) => void
    ): void => {
      const isbn: string | undefined = params.isbn;
      if (!isbn) {
        resolve({ book: null });
        return;
      }
      server
        .post(`/api/book/isbn/`, { filter: { isbn } })
        .then(
          ({
            data,
          }: AxiosResponse<
            ResponseType<{
              book: BookInterface & {
                available: boolean;
              };
            }>
          >): void => {
            if (!data.success) {
              data.errors.forEach((error: string): void => {
                toast.error(error);
              });
              resolve({ book: null });
              return;
            }
            resolve({
              book: data.data?.book as BookInterface & {
                available: boolean;
                alreadyBorrowed: boolean | null;
              },
            });
          }
        )
        .catch((error: unknown): void => {
          console.error(error);
          toast.error("Error loading book");
          resolve({ book: null });
        });
    }
  );
};

export default ISBNBookLoader;
