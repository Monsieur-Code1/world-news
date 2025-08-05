import { NavLink } from 'react-router-dom';
import '../Styles/Card.css';
import '../Styles/Navbar.css';
export default function Navbar({ language, setLanguage, fromDate, setFromDate, toDate, setToDate }) {
  return (
    <nav
      className='navbar navbar-expand-lg bg-primary '
      style={{ fontFamily: 'FontNew', position: 'sticky', top: '0', zIndex: '99' }}>
      <div className='container-fluid'>
        {/* اللوجو */}
        <NavLink className='navbar-brand me-4 ' to='/#'>
          World News
        </NavLink>

        {/* زر الموبايل */}
        <button
          className='navbar-toggler'
          type='button'
          data-bs-toggle='collapse'
          data-bs-target='#navbarNav'
          aria-controls='navbarNav'
          aria-expanded='false'
          aria-label='Toggle navigation'>
          <span className='navbar-toggler-icon ' />
        </button>

        {/* الروابط */}
        <div className='collapse navbar-collapse' id='navbarNav'>
          <ul className='navbar-nav ms-auto mb-2 mb-lg-0'>
            <li className='nav-item' style={{ fontSize: '15px' }}>
              <p className=' btn btn-outline-info ms-3 nav-link'> Language</p>
            </li>
            <li className='nav-item'>
              <p className='btn btn-outline-info ms-3 nav-link'>
                <select className='formX' value={language} onChange={(e) => setLanguage(e.target.value)}>
                  <option value='ar'>العربية</option>
                  <option value='en'>English</option>
                  <option value='fr'>Français</option>
                  <option value='it'>Italiano</option>
                  <option value='de'>Deutsch</option>
                </select>
              </p>
            </li>
            <li className='nav-item' style={{ fontSize: '15px' }}>
              <p className='btn btn-outline-info ms-3 nav-link'>From Date</p>
            </li>
            <li className='nav-item'>
              <p className='btn btn-outli ms-3 nav-link'>
                <input
                  className='formX'
                  type='date'
                  id='fromDate'
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                />
              </p>
            </li>
            <li className='nav-item' style={{ fontSize: '15px' }}>
              <p className='btn btn-outline-info ms-3 nav-link'>To Date </p>
            </li>

            <li className='nav-item'>
              <p className='btn btn-outline-info ms-3 nav-link'>
                <input
                  type='date'
                  className='formX'
                  id='toDate'
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                />
              </p>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
