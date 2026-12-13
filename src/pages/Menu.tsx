let Matseðill = [];

async function Menu() {
  const response = await fetch("./data/menu.json");
  const menu = await response.json();
  Matseðill = menu.json;
  render();
}

function render() {}

Menu();
