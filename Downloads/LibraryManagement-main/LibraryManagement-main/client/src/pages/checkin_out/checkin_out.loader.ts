import { type AxiosResponse } from "axios";
import server from "../../utils/axios.util";
import { redirect, type LoaderFunction } from "react-router-dom";

const CheckInOutLoader: LoaderFunction = (): Promise<Response | void> => {
  return new Promise<Response | void>(
    (resolve: (value: Response | void) => void): void => {
      server
        .post("/api/user/auth/refresh")
        .then(({ data }: AxiosResponse): void => {
          if (!data.success) {
            resolve(redirect("/login"));
            return;
          }
          resolve();
        })
        .catch((): void => {
          resolve(redirect("/login"));
        });
    }
  );
};

export default CheckInOutLoader;
