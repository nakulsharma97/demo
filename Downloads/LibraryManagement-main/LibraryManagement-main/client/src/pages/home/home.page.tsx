import { type JSX, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Clock3,
  ClipboardList,
  DoorOpen,
  RefreshCw,
  Search,
  Sparkles,
  Star,
} from "lucide-react";
import BookCard from "../../components/bookcard.component.tsx";
import { BookInterface } from "../../types/books.types.ts";
import { IssueStatus } from "../../types/issue.types.ts";
import { HomeLoaderData } from "./home.loader.ts";

type RecommendedBook = Pick<
  BookInterface,
  "title" | "coverImageUrl" | "isbn" | "summary" | "authors" | "rating"
>;

function HomePage(): JSX.Element {
  const { books: recommendedBooks, history } = useLoaderData() as HomeLoaderData;
  const [query, setQuery] = useState<string>("");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredBooks = recommendedBooks.filter((book: RecommendedBook): boolean => {
    if (!normalizedQuery) {
      return true;
    }
    const haystack = `${book.title} ${book.authors.join(" ")} ${book.summary}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const now = Date.now();
  const activeBorrows = history.filter(({ status }): boolean => {
    return status === IssueStatus.ISSUED || status === IssueStatus.OVERDUE;
  }).length;
  const overdueBooks = history.filter(({ status, dueDate }): boolean => {
    if (status === IssueStatus.RETURNED) {
      return false;
    }
    if (status === IssueStatus.OVERDUE) {
      return true;
    }
    return new Date(dueDate).getTime() < now;
  }).length;

  const averageRating = recommendedBooks.length
    ? (
        recommendedBooks.reduce((sum: number, book: RecommendedBook): number => {
          return sum + book.rating;
        }, 0) / recommendedBooks.length
      ).toFixed(1)
    : "0.0";
  const uniqueAuthors = new Set(
    recommendedBooks.flatMap((book: RecommendedBook): string[] => book.authors)
  ).size;

  const quickActions = [
    {
      to: "/books",
      label: "Browse catalog",
      description: "Find books by genre or ISBN.",
      icon: BookOpen,
    },
    {
      to: "/checkin-out",
      label: "Check in/out",
      description: "Issue or return a title quickly.",
      icon: DoorOpen,
    },
    {
      to: "/history",
      label: "Open history",
      description: "Review recent activity and fines.",
      icon: ClipboardList,
    },
  ];

  return (
    <div className={`flex flex-col gap-8 p-4 sm:p-8`}>
      <section className={`relative overflow-hidden rounded-[2rem] border border-white/70 bg-gradient-to-br from-white/80 via-secondary/90 to-primary/90 p-6 shadow-[0_30px_90px_rgba(114,91,58,0.12)] sm:p-10`}>
        <div className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-tertiary/20 blur-3xl`} />
        <div className={`pointer-events-none absolute -bottom-16 left-1/2 h-48 w-48 rounded-full bg-dark/10 blur-3xl`} />
        <div className={`relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center`}>
          <div className={`flex flex-col gap-6`}>
            <div className={`inline-flex w-fit items-center gap-2 rounded-full border border-dark/10 bg-white/70 px-4 py-2 text-sm font-semibold text-dark shadow-sm`}>
              <Sparkles size={16} />
              Discovery dashboard
            </div>
            <div className={`flex flex-col gap-4`}>
              <h1 className={`max-w-3xl text-5xl font-bold leading-tight sm:text-6xl`}>
                Knowledge Resource Center
                <span className={`block font-libre-caslon-text text-tertiary`}>
                  built for faster discovery
                </span>
              </h1>
              <p className={`max-w-2xl text-lg text-dark/85 sm:text-xl`}>
                Explore the catalog, jump into check in/out, and browse the most popular books in one place.
              </p>
            </div>
            <div className={`flex flex-wrap gap-3`}>
              <Link
                to={`/checkin-out`}
                className={`inline-flex items-center gap-2 rounded-full bg-tertiary px-5 py-3 font-semibold text-white shadow-lg shadow-tertiary/25 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2 focus-visible:ring-offset-primary`}>
                Check in/out
                <DoorOpen size={20} />
              </Link>
              <Link
                to={`/books`}
                className={`inline-flex items-center gap-2 rounded-full border border-dark/10 bg-white/80 px-5 py-3 font-semibold text-dark shadow-sm transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark/40 focus-visible:ring-offset-2 focus-visible:ring-offset-primary`}>
                Browse catalog
                <ArrowRight size={20} />
              </Link>
            </div>
            <div className={`grid gap-3 sm:grid-cols-3`}>
              <div className={`rounded-2xl border border-white/60 bg-white/75 p-4 shadow-sm`}>
                <div className={`text-3xl font-bold`}>{recommendedBooks.length}</div>
                <div className={`text-sm text-dark/75`}>Recommended titles</div>
              </div>
              <div className={`rounded-2xl border border-white/60 bg-white/75 p-4 shadow-sm`}>
                <div className={`flex items-baseline gap-2 text-3xl font-bold`}>
                  {averageRating}
                  <Star size={18} className={`fill-yellow-400 text-yellow-400`} />
                </div>
                <div className={`text-sm text-dark/75`}>Average rating</div>
              </div>
              <div className={`rounded-2xl border border-white/60 bg-white/75 p-4 shadow-sm`}>
                <div className={`text-3xl font-bold`}>{uniqueAuthors}</div>
                <div className={`text-sm text-dark/75`}>Featured authors</div>
              </div>
            </div>
          </div>

          <div className={`rounded-[1.75rem] border border-white/60 bg-white/75 p-5 shadow-xl shadow-dark/5 backdrop-blur`}>
            <div className={`flex items-center justify-between gap-4`}>
              <div>
                <div className={`text-sm font-semibold uppercase tracking-[0.2em] text-dark/60`}>
                  Quick search
                </div>
                <div className={`text-xl font-bold text-dark`}>
                  Find a featured book
                </div>
              </div>
              <BookOpen className={`text-tertiary`} />
            </div>
            <label className={`mt-5 flex items-center gap-3 rounded-2xl border border-dark/10 bg-white px-4 py-3 transition focus-within:border-tertiary/60 focus-within:ring-2 focus-within:ring-tertiary/20`}>
              <Search size={18} className={`text-dark/60`} />
              <input
                type="search"
                value={query}
                onChange={(e): void => setQuery(e.target.value)}
                placeholder="Search title, author, or summary"
                className={`w-full bg-transparent outline-none placeholder:text-dark/45`}
              />
              {query ? (
                <button
                  type="button"
                  onClick={(): void => setQuery("")}
                  className={`rounded-full border border-dark/10 px-3 py-1 text-sm font-medium text-dark/70 transition hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary/40`}>
                  <RefreshCw size={14} />
                </button>
              ) : null}
            </label>
            <div className={`mt-5 rounded-2xl bg-primary/70 p-4`}>
              <div className={`text-sm font-semibold text-dark/75`}>
                {filteredBooks.length} result{filteredBooks.length === 1 ? "" : "s"}
              </div>
              <p className={`mt-1 text-sm text-dark/75`}>
                Use the search box to filter the featured books below.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={`grid gap-4 lg:grid-cols-[1fr_1.1fr]`}>
        <div className={`grid gap-4 sm:grid-cols-3`}>
          <div className={`rounded-[1.5rem] border border-white/60 bg-white/80 p-5 shadow-sm`}>
            <div className={`flex items-center justify-between gap-3`}>
              <div className={`text-sm font-semibold uppercase tracking-[0.18em] text-dark/60`}>
                Overdue books
              </div>
              <AlertTriangle className={`text-rose-500`} size={18} />
            </div>
            <div className={`mt-3 text-3xl font-bold text-dark`}>{overdueBooks}</div>
            <div className={`mt-1 text-sm text-dark/75`}>
              Items that need attention now.
            </div>
          </div>
          <div className={`rounded-[1.5rem] border border-white/60 bg-white/80 p-5 shadow-sm`}>
            <div className={`flex items-center justify-between gap-3`}>
              <div className={`text-sm font-semibold uppercase tracking-[0.18em] text-dark/60`}>
                Active borrows
              </div>
              <Clock3 className={`text-tertiary`} size={18} />
            </div>
            <div className={`mt-3 text-3xl font-bold text-dark`}>{activeBorrows}</div>
            <div className={`mt-1 text-sm text-dark/75`}>
              Titles currently issued to readers.
            </div>
          </div>
          <div className={`rounded-[1.5rem] border border-white/60 bg-white/80 p-5 shadow-sm`}>
            <div className={`flex items-center justify-between gap-3`}>
              <div className={`text-sm font-semibold uppercase tracking-[0.18em] text-dark/60`}>
                Featured authors
              </div>
              <Sparkles className={`text-dark/60`} size={18} />
            </div>
            <div className={`mt-3 text-3xl font-bold text-dark`}>{uniqueAuthors}</div>
            <div className={`mt-1 text-sm text-dark/75`}>
              Distinct authors in the featured set.
            </div>
          </div>
        </div>

        <div className={`rounded-[1.75rem] border border-white/70 bg-white/75 p-5 shadow-sm`}>
          <div className={`flex items-center justify-between gap-4`}>
            <div>
              <div className={`text-sm font-semibold uppercase tracking-[0.2em] text-dark/60`}>
                Quick actions
              </div>
              <div className={`text-xl font-bold text-dark`}>
                Jump straight into the most common tasks
              </div>
            </div>
            <BookOpen className={`text-tertiary`} />
          </div>
          <div className={`mt-5 grid gap-3 sm:grid-cols-3`}>
            {quickActions.map(({ to, label, description, icon: Icon }): JSX.Element => {
              return (
                <Link
                  key={label}
                  to={to}
                  className={`group rounded-2xl border border-dark/10 bg-white/80 p-4 transition hover:-translate-y-0.5 hover:border-tertiary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2 focus-visible:ring-offset-white`}>
                  <Icon className={`text-tertiary`} size={20} />
                  <div className={`mt-3 font-semibold text-dark`}>{label}</div>
                  <div className={`mt-1 text-sm text-dark/75`}>
                    {description}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`grid gap-6 lg:grid-cols-[0.8fr_1.2fr]`}>
        <div className={`rounded-[1.75rem] border border-white/70 bg-white/70 p-6 shadow-sm`}>
          <div className={`flex flex-col gap-3`}>
            <div className={`text-sm font-semibold uppercase tracking-[0.2em] text-dark/60`}>
              Recommended reads
            </div>
            <h2 className={`text-3xl font-bold leading-tight sm:text-4xl`}>
              Handpicked books with strong community interest
            </h2>
            <p className={`max-w-md text-dark/75`}>
              The list updates from the borrowing history and now shows the real book titles instead of a placeholder.
            </p>
          </div>
          <div className={`mt-6 flex flex-wrap gap-2`}>
            <Link
              to={`/books`}
              className={`rounded-full bg-tertiary px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2 focus-visible:ring-offset-white`}>
              View all books
            </Link>
            <Link
              to={`/history`}
              className={`rounded-full border border-dark/10 bg-white px-4 py-2 text-sm font-semibold text-dark transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white`}>
              Review history
            </Link>
          </div>
        </div>

        <div className={`grid gap-4 sm:grid-cols-2 xl:grid-cols-3`}>
          {filteredBooks.length ? (
            filteredBooks.map((book: RecommendedBook): JSX.Element => {
              return (
                <BookCard
                  key={book.isbn}
                  book={{
                    ...book,
                    copies: 0,
                    genres: [],
                    pages: 0,
                  }}
                  size="lg"
                />
              );
            })
          ) : (
            <div className={`col-span-full rounded-[1.75rem] border border-dashed border-dark/20 bg-white/60 p-8 text-center text-dark/70`}>
              No featured books match your search.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
