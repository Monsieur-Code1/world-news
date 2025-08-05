import { useLocation, useNavigate } from 'react-router-dom';
export default function DetailsCard() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { title, image, description, link, author, content, publishedAt } = state || {};
  console.log(state);
  return (
    <div className='max-w-3xl mx-auto bg-white rounded-2xl shadow-md overflow-hidden p-6 mt-10 d-flex flex-column justify-content-center text-center'>
      <div>
        <img src={image} alt={title} style={{ width: '300px', margin: '10px aut0' }} />
      </div>
      <h2 className='text-3xl font-bold mb-4'>{title}</h2>
      <h3>{author}</h3>
      {/* <h3>{content}</h3> */}
      <h4>{publishedAt}</h4>
      <p className='text-gray-700 mb-6'>{description}</p>
      {link && (
        <a
          href={link}
          target='_blank'
          rel='noopener noreferrer'
          className='inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition'>
          اقرأ الخبر من المصدر
        </a>
      )}
      <button className='btn btn-outline-warning' onClick={() => navigate('/')}>
        الصفحة الرئيسية
      </button>
    </div>
  );
}
