import Header from "./components/Header";

function App() {
  function handleSearch(q) {
    console.log("ค้นหา:", q);
  }

  return (
    <>
      <Header logo="EasyShop" cartCount={2} onSearch={handleSearch} />
      <h1 className="p-4">ยินดีต้อนรับสู่ EasyShop!</h1>
    </>
  );
}

export default App;
