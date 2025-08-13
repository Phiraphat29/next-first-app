export default function Page({ params }: { params: { teacherId: string } }) {
  const { teacherId } = params;
  return (
    <div>
      <h1 className="text-2xl font-bold text-center text-blue-700">
        สวัสดี อาจารย์รหัส : {teacherId}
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
