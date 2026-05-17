import { type JSX } from "react";
import { BookGenre, BookInterface } from "../types/books.types";
import { Star } from "lucide-react";
import { Link, LinkProps } from "react-router-dom";

interface BookCardProps extends Omit<LinkProps, "to"> {
  size?: "sm" | "md" | "lg" | "custom";
  book: Omit<BookInterface, "_id">;
}

function getAvailabilityLabel(copies: number): { label: string; tone: string } {
  if (copies <= 0) {
    return {
      label: "Unavailable",
      tone: "border-rose-200 bg-rose-50 text-rose-700",
    };
  }

  if (copies === 1) {
    return {
      label: "Last copy",
      tone: "border-amber-200 bg-amber-50 text-amber-700",
    };
  }

  if (copies <= 3) {
    return {
      label: `${copies} copies left`,
      tone: "border-orange-200 bg-orange-50 text-orange-700",
    };
  }

  return {
    label: `${copies} copies available`,
    tone: "border-emerald-200 bg-emerald-50 text-emerald-700",
  };
}

function getRatingTrendLabel(rating: number): { label: string; tone: string } {
  if (rating >= 4.5) {
    return {
      label: "Top rated",
      tone: "border-tertiary/30 bg-tertiary/10 text-dark",
    };
  }

  if (rating >= 4) {
    return {
      label: "Reader favorite",
      tone: "border-sky-200 bg-sky-50 text-sky-700",
    };
  }

  if (rating >= 3) {
    return {
      label: "Steady interest",
      tone: "border-dark/10 bg-white text-dark/80",
    };
  }

  return {
    label: "Low rating",
    tone: "border-slate-200 bg-slate-50 text-slate-600",
  };
}

function getGenreClass(genre: BookGenre): string {
  if (genre === BookGenre.BUSINESS) {
    return "border-slate-200 bg-slate-50 text-slate-700";
  }
  if (genre === BookGenre.FANTASY) {
    return "border-indigo-200 bg-indigo-50 text-indigo-700";
  }
  if (genre === BookGenre.DETECTIVE) {
    return "border-emerald-200 bg-emerald-50 text-emerald-700";
  }
  if (genre === BookGenre.DRAMA) {
    return "border-rose-200 bg-rose-50 text-rose-700";
  }
  if (genre === BookGenre.EDUCATION) {
    return "border-cyan-200 bg-cyan-50 text-cyan-700";
  }
  return "border-violet-200 bg-violet-50 text-violet-700";
}

function BookCard({
  size = "sm",
  book,
  className,
  ...rest
}: BookCardProps): JSX.Element {
  return (
    <Link
      to={`/books/isbn/${book.isbn}`}
      {...rest}
      title={book.summary}
      className={`group flex w-32 flex-col justify-between rounded-2xl border border-dark/10 bg-white/75 p-3 text-dark shadow-sm backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:border-tertiary/30 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
        size == "sm"
          ? "sm:w-40"
          : size === "md"
          ? "sm:w-48"
          : size === "lg" && "sm:w-64"
      } ${className ?? ""}`}>
      <div className={`flex flex-col gap-3`}>
        <img
          loading={"lazy"}
          src={book.coverImageUrl}
          alt={book.title}
          className="w-full aspect-[3/4] rounded-xl object-cover transition duration-200 group-hover:scale-[1.02]"
        />
        <div className={`flex flex-col gap-1`}>
          <div
            className={`overflow-hidden text-ellipsis font-semibold leading-snug text-dark ${
              size === "sm" ? "text-sm" : size === "md" ? "text-base" : "text-xl"
            } line-clamp-2`}
            title={book.title}>
            {book.title}
          </div>
          <div className={`text-xs text-dark/85`}>
            {book.authors.slice(0, 2).join(", ")}
            {book.authors.length > 2 && " et al."}
          </div>
        </div>
      </div>
      <div className={`mt-3 flex flex-wrap gap-2`}>
        {book.genres.slice(0, 2).map((genre: BookGenre): JSX.Element => {
          return (
            <span
              key={genre}
              className={`rounded-full border px-2 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] ${getGenreClass(
                genre
              )}`}>
              {genre}
            </span>
          );
        })}
        <span
          className={`rounded-full border px-2 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] ${getAvailabilityLabel(
            book.copies
          ).tone}`}>
          {getAvailabilityLabel(book.copies).label}
        </span>
        <span
          className={`rounded-full border px-2 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] ${getRatingTrendLabel(
            book.rating
          ).tone}`}>
          {getRatingTrendLabel(book.rating).label}
        </span>
      </div>
      <div
        title={`${book.rating.toPrecision(2)} rating`}
        className={`mt-4 flex items-center gap-1`}>
        {Array(5)
          .fill(0)
          .map(
            (_: number, i: number): JSX.Element => (
              <Star
                key={i}
                size={14}
                className={`${
                  i < Math.round(book.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            )
          )}
        <span className={`ml-1 text-xs font-medium text-dark/80`}>
          {book.rating.toFixed(1)}
        </span>
      </div>
    </Link>
  );
}

export default BookCard;
