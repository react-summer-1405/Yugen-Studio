export const getListViewState = ({
  isLoading,
  isError,
  hasData,
  isFetching,
  isPlaceholderData,
}) => ({
  showSkeleton: isLoading,
  showError: isError && !hasData,
  showEmpty: !isLoading && !isError && !hasData,
  showList: !isLoading && hasData,
  showFetching: isFetching && !isLoading && !isPlaceholderData,
  showFiltering: isPlaceholderData,
});
