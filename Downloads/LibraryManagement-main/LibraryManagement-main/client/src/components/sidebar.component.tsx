import {
  Home,
  LogOut,
  History,
  FileText,
  Settings,
  SidebarOpen,
  SidebarClose,
} from "lucide-react";
import {
  Form,
  NavLink,
  SessionData,
  useRouteLoaderData,
  type NavLinkRenderProps,
} from "react-router-dom";
import { type JSX, useState } from "react";
import RootLayoutLoader from "./layout.component/layout.loader";

function Sidebar(): JSX.Element {
  const [isOpen, setIsOpen] = useState<boolean>(
    (): boolean => typeof window !== "undefined" && window.innerWidth > 768
  );
  const { loggedIn }: SessionData = useRouteLoaderData<typeof RootLayoutLoader>(
    "layout"
  ) as SessionData;

  const navClass = ({ isActive }: NavLinkRenderProps): string => {
    return `flex items-center gap-2 rounded-lg px-3 py-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
      isActive
        ? "bg-secondary font-semibold text-dark shadow-sm ring-1 ring-tertiary/20"
        : "hover:bg-secondary/70 hover:ring-1 hover:ring-secondary"
    }`;
  };

  return (
    <div
      className={`flex flex-col justify-between gap-4 pb-2 ${
        isOpen ? "lg:min-w-xs md:min-w-[16rem] sm:min-w-[12rem]" : ""
      }`}>
      <div className={`flex flex-col gap-4`}>
        <button
          type="button"
          title={isOpen ? "Close Sidebar" : "Open Sidebar"}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
          className={`w-fit cursor-pointer rounded-full border border-dark/40 bg-secondary p-2 transition hover:border-tertiary/40 hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2 focus-visible:ring-offset-primary`}
          onClick={(): void => setIsOpen((pIs: boolean): boolean => !pIs)}>
          {isOpen ? <SidebarClose size={20} /> : <SidebarOpen size={20} />}
        </button>

        <ul className={`flex flex-col gap-4 ${isOpen ? "flex" : "hidden"}`}>
          <li>
            <NavLink className={navClass} to={`/`}>
              <Home size={18} />
              Home
            </NavLink>
          </li>
          <li>
            <NavLink className={navClass} to={`/history`}>
              <History size={18} />
              History
            </NavLink>
          </li>
          <li>
            <NavLink className={navClass} to={`/policies`}>
              <FileText size={18} />
              Policies
            </NavLink>
          </li>
          <li>
            <NavLink className={navClass} to={`/settings`}>
              <Settings size={18} />
              Settings
            </NavLink>
          </li>
        </ul>
      </div>
      {loggedIn && (
        <Form method={"POST"} action={"/logout"}>
          <button
            type="submit"
            className={`flex items-center gap-2 rounded-lg px-3 py-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
              isOpen ? "hover:bg-secondary" : "hidden"
            }`}>
            <LogOut size={18} />
            Logout
          </button>
        </Form>
      )}
    </div>
  );
}

export default Sidebar;
