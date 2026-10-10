import Container from "../../components/Container";

const ListingLayout = ({children  , filters, sort}) => {
  return (
    <>
      <Container
        addClass="min-h-200 flex gap-5 justify-between mt-20"
        as="main"
      >
        <aside className="border-2 rounded-4xl border-(--gray-400) w-75 h-164 mt-15">{filters}</aside>

        <section className="w-[78%]">
          <div className="h-10">{sort}</div>
          <div className="flex flex-wrap justify-center gap-10 mt-5">
            {children }
          </div>
        </section>
      </Container>
    </>
  );
};
export default ListingLayout;
