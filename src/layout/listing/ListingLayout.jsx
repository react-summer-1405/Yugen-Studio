import Container from "../../components/Container";

const ListingLayout = ({ children, filters, sort , paginationContainer , fetchLoading }) => {
  return (
    <>
      <Container
        addClass="min-h-200 flex gap-5 justify-between mt-10"
        as="main"
      >
        <aside className="border-2 sticky top-5 rounded-4xl border-(--gray-400) w-75 h-fit mt-15 px-4 py-5 box-border">
          <h2 className="text-2xl bold">فیلتر</h2>
          {filters}
        </aside>

        <section className="w-[78%]">
          <div className="h-10 flex gap-4 items-center text-(--text-primary) md:px-9">
            <h4 className="text-xl bold">ترتیب</h4>
            {sort}
          </div>

          {fetchLoading && <div className="mt-5">{fetchLoading}</div>}

          <div className="flex flex-wrap justify-center gap-10 mt-5">
            {children}
          </div>
        {paginationContainer}
        </section>
      </Container>
    </>
  );
};
export default ListingLayout;
