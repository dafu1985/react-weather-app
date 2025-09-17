import Title from "./components/Title";
import Form from "./components/Form";
import Results from "./components/Results";
import { useState } from "react";
import Loading from "./components/Loading";

const App = () => {
  const [loading, setLoading] = useState(false)
  const [city, setCity] = useState(""); // cityのステートを初期化
  const [results, setResults] = useState({
    country: "",
    cityName: "",
    temperature: "",
    conditionTest: "",
    icon: "",
  }); // 結果のステートを初期化
  const [error, setError] = useState(""); // エラーメッセージのステートを初期化

  const getWeather = (event) => {
    event.preventDefault(); // フォームのデフォルトの送信を防ぐ
    setLoading(true)

    // cityが空でないことを確認
    if (!city) {
      setError("Please enter a city."); // エラーメッセージを設定
      return;
    }

    // 天気APIにリクエストを送信
    fetch(
      //`https://api.weatherapi.com/v1/current.json?key=dc4db2d87e52456b9f820527240608&q=${city}&aqi=no`
      `https://proxy-server-two-ivory.vercel.app/weather-data?${city}`
    )
      .then((res) => {
        // レスポンスが正常か確認
        if (!res.ok) {
          throw new Error("エラーが発生しました。リロードし、もう一度入力してください。"); // エラーをスロー
        }
        return res.json(); // JSON形式のレスポンスを返す
      })
      .then((data) => {
        // レスポンスが予期された形式か確認
        if (data.location && data.current) {
          // 結果のステートを更新
          setResults({
            country: data.location.country,
            cityName: data.location.name,
            temperature: data.current.temp_c,
            conditionTest: data.current.condition.text,
            icon: data.current.condition.icon,
          });
          setLoading(false)
          setCity("")
          setError(""); // エラーメッセージをクリア
        } else {
          throw new Error("Unexpected response format"); // エラーをスロー
        }
      })
      .catch((err) => {
        setError(err.message); // エラーメッセージを設定
      });
  };

  return (
    <div className="wrapper">
      <div className="container">
        <Title />
        <Form setCity={setCity} getWeather={getWeather} city={city} />
        {error && <p className="error">{error}</p>} {/* エラーメッセージを表示 */}
        <Results results={results} />
        {loading && <Loading />}
      </div>
    </div>
  );
};

export default App;
