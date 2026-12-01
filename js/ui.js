const categoryFilters = document.getElementById("category-filters");
export function createCategoryButton(element) {
  const categoryButton = document.createElement("button");
  categoryButton.dataset.category = element;
  categoryButton.innerText = element;
  categoryButton.className =
    "bg-white text-[#6D7394] border border-[#E5DFF5] rounded-full px-4 py-2 text-sm hover:bg-[#6938d3] hover:text-white";
  categoryFilters.append(categoryButton);
}
