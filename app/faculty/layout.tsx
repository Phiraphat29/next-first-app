import FacNavBar from "@/components/FacNavBar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <FacNavBar />
      <h1 className="text-4xl font-bold text-center text-red-700 p-5">
        FACULTY
      </h1>
      <hr />
      {children}
    </div>
  );
}
