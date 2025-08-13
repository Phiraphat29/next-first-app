export default function Page({ params }: { params: { stuCode: string } }) {
  const { stuCode } = params;
  return (
    <div>
      <h1 className="text-2xl font-bold text-center text-blue-700">
        สวัสดี นักศึกษารหัส : {stuCode}
      </h1>
      <hr />
      <p className="text-center">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Soluta cumque
        adipisci omnis ullam, ipsam magnam eos, expedita enim eaque maxime unde
        illo, impedit corporis assumenda molestias? Eveniet iure eos
        repellendus?
      </p>
    </div>
  );
}
