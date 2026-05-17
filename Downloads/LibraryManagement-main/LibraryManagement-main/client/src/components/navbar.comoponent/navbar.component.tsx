import {
  type JSX,
  useState,
  type ChangeEvent,
  type HTMLAttributes,
} from "react";
import {
  LogIn,
  BookX,
  Earth,
  Heart,
  Castle,
  Search,
  BookOpen,
  UserRound,
  DollarSign,
} from "lucide-react";
import {
  Link,
  NavLink,
  useFetcher,
  useRouteLoaderData,
  type NavLinkRenderProps,
} from "react-router-dom";
import RootLayoutLoader, {
  SessionData,
} from "../layout.component/layout.loader";
import { type BookInterface } from "../../types/books.types";

interface NavbarProps extends HTMLAttributes<HTMLDivElement> {
  onlyMain?: boolean;
}

function Navbar({
  onlyMain = false,
  className,
  ...rest
}: NavbarProps): JSX.Element {
  const session = useRouteLoaderData<typeof RootLayoutLoader>(
    "layout"
  ) as SessionData;

  const [titleFilter, setTitleFilter] = useState<string>("");

  const bookFetcher = useFetcher<{
    books: BookInterface[] | null;
  }>();

  const navClass = ({ isActive }: NavLinkRenderProps): string => {
    return `px-4 py-2 rounded-lg flex justify-center items-center gap-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
      isActive
        ? "bg-tertiary font-medium text-white shadow-md"
        : "hover:bg-secondary hover:ring-1 hover:ring-white"
    }`;
  };

  return (
    <div
      {...rest}
      className={`sticky top-0 z-20 flex flex-col gap-4 bg-primary p-4 sm:p-8 sm:gap-8 ${className ?? ""}`}>
      <nav className={`flex items-center justify-between gap-8`}>
        <Link
          to={`/`}
          className={`text-2xl font-bold uppercase tracking-[0.12em] text-dark transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2 focus-visible:ring-offset-primary`}>
          UniArchive
        </Link>
        {!onlyMain && (
          <>
            <div className={`relative flex flex-col gap-2`}>
              <bookFetcher.Form action={`/booksearch`} method={`POST`}>
                <label
                  className={`group hidden max-w-md grow items-center gap-2 rounded-xl border border-dark/40 bg-white px-4 py-2 transition focus-within:border-tertiary/60 focus-within:ring-2 focus-within:ring-tertiary/20 sm:flex`}
                  htmlFor="search">
                  <button type={`submit`} aria-label="Search books">
                    <Search size={20} />
                  </button>
                  <input
                    name={"title"}
                    type="search"
                    value={titleFilter}
                    className={`grow cursor-default bg-transparent outline-none placeholder:text-dark/50`}
                    placeholder={`Search name of the book or author...`}
                    onChange={(e: ChangeEvent<HTMLInputElement>): void => {
                      setTitleFilter(e.target.value);
                      bookFetcher.submit(new FormData(e.target.form || undefined), {
                        method: "POST",
                        action: "booksearch",
                        encType: "multipart/form-data",
                      });
                    }}
                  />
                  {bookFetcher.data?.books ? (
                    <div
                      className={`absolute left-0 top-12 hidden max-h-54 w-full flex-col gap-1 overflow-auto rounded-xl border border-dark/40 bg-white p-2 shadow-lg scrollbar group-focus-within:flex snap-y`}>
                      <div
                        className={`${
                          !bookFetcher.data.books.length && "hidden"
                        } sticky snap-start -top-2 left-0 bg-white p-2 text-dark/75`}>
                        {bookFetcher.data?.books.length} books found
                      </div>
                      {bookFetcher.data?.books.length !== 0 ? (
                        <>
                          {bookFetcher.data?.books.map(
                            (book: BookInterface): JSX.Element => (
                              <Link
                                key={book.isbn}
                                to={`/books/isbn/${book.isbn}`}
                                className={`snap-start min-h-fit w-full overflow-hidden text-ellipsis rounded-md px-2 py-1 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary/40 hover:bg-primary`}>
                                <div className={`flex gap-2`}>
                                  <img
                                    className={`h-10 w-10 rounded-sm`}
                                    src={book.coverImageUrl}
                                    alt={`${book.title}'s cover`}
                                  />
                                  <div className={`text-dark/85`}>{book.title}</div>
                                </div>
                              </Link>
                            )
                          )}
                        </>
                      ) : (
                        <div className={`flex justify-between gap-2 p-2`}>
                          <span className={`text-dark/75`}>No book found</span>
                          <BookX className={`text-dark/80`} size={20} />
                        </div>
                      )}
                    </div>
                  ) : null}
                </label>
              </bookFetcher.Form>
            </div>
            {session.loggedIn ? (
              <div className={`flex items-center justify-center gap-2 text-dark/85`}>
                <div
                  className={`flex items-center justify-center rounded-full border border-dark/30 bg-secondary p-2`}>
                  <UserRound size={24} />
                </div>
                {session.user.name}
              </div>
            ) : (
              <Link
                to={`/login`}
                className={`flex items-center justify-center gap-2 rounded-lg bg-tertiary px-4 py-2 font-medium text-white transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2 focus-visible:ring-offset-primary`}>
                Login <LogIn size={16} />
              </Link>
            )}
          </>
        )}
      </nav>
      <nav className={`${onlyMain ? "hidden" : ""}`}>
        <ul className={`flex flex-wrap justify-center gap-2`}>
          <li>
            <NavLink className={navClass} end to="/books">
              All
            </NavLink>
          </li>
          <li>
            <NavLink className={navClass} to="/books/genre/fantasy">
              <Castle size={16} />
              Fantasy
            </NavLink>
          </li>
          <li>
            <NavLink className={navClass} to="/books/genre/drama">
              <Heart size={16} />
              Drama
            </NavLink>
          </li>
          <li>
            <NavLink className={navClass} to="/books/genre/detective">
              <Search size={16} />
              Detective
            </NavLink>
          </li>
          <li>
            <NavLink className={navClass} to="/books/genre/education">
              <BookOpen size={16} />
              Education
            </NavLink>
          </li>
          <li>
            <NavLink className={navClass} to="/books/genre/psychology">
              <Earth size={16} />
              Psychology
            </NavLink>
          </li>
          <li>
            <NavLink className={navClass} to="/books/genre/business">
              <DollarSign size={16} />
              Business
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
