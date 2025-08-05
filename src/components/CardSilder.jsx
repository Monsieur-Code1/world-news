import { useEffect, useState } from 'react';
import '../Styles/Card.css';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';

const keyApi = '630445498c534162aac4afa4c1399f11';

export default function CardSlider() {
  const [language, setLanguage] = useState('ar');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [keyword, setKeyword] = useState('');
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();
    async function FetchApiNews() {
      try {
        setIsLoading(true);
        setError('');
        const fetchData = await fetch(
          `https://newsapi.org/v2/everything?q=${
            keyword || 'news'
          }&language=${language}&from=${fromDate}&to=${toDate}&sortBy=publishedAt&pageSize=100&apiKey=${keyApi}`,{ signal: controller.signal },
        );
        if (!fetchData.ok) throw new Error('حدث خطأ أثناء جلب الأخبار');
        const data = await fetchData.json();
        setNews(data.articles);
        console.log(data.articles);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    FetchApiNews();
    return function () {
      controller.abort();
    };
  }, [fromDate, keyword, language, toDate]);

  return (
    <>
      <Navbar {...{ language, setLanguage, fromDate, setFromDate, toDate, setToDate }} />
      <h2 className='text-center'>World News</h2>
      <div className='containerX'>
        {isLoading ? (
          <div style={{height:"100vh"}} className='d-flex justify-content-center '>
            <h1 style={{ margin: '10px auto', width: '100%' }} className='text-center'>Loading...</h1>
          </div>
        ) : (
          <div className='news text-center'>
            {news.map((el, index) => (
              <div
                key={el.title}
                className='card cardX'
                style={{ height: '22rem', padding: '10px 5px', margin: '10px 5px' }}>
                <img src={el.urlToImage} className='card-img-top' alt='Image 3' />
                <div className='card-body'>
                  <h5 className='card-title'>{el.author}</h5>

                  <button
                    className='btn btn-primary'
                    onClick={() =>
                      navigate(`/CardDetails/${index}`, {
                        state: {
                          title: el.title,
                          image: el.urlToImage,
                          author: el.author,
                          content: el.content,
                          publishedAt: el.publishedAt,
                          description: el.description,
                          link: el.url,
                        },
                      })
                    }>
                    عرض المزيد
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}