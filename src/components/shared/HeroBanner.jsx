// import React from 'react';

// const HeroBanner = ({ title, subtitle, ctaText }) => {
//   return (
//     <section className="hero-banner">
//       <div className="container">
//         <h1 className="fade-in">{title}</h1>
//         <p className="fade-in" style={{ animationDelay: '0.2s' }}>{subtitle}</p>
//         {ctaText && (
//           <button className="btn btn-primary fade-in" style={{ animationDelay: '0.4s' }}>
//             {ctaText}
//           </button>
//         )}
//       </div>
//     </section>
//   );
// };

// export default HeroBanner;

// import React, { useState, useEffect } from 'react';

// const HeroBanner = ({ title, subtitle, ctaText }) => {
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);

//   // Replace these with actual image URLs of temples
//   const templeImages = [
//     'https://arkeonews.net/wp-content/uploads/2022/05/Dwarkadish-temple-min-scaled.jpeg', // Example placeholder
//     'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjJxrlHvml5kkhvUs8p0B5D7SzrygUvmtFXPhQA96J65mOET-OTH5pU59ry6u4hGVoQbfdZAayAil6g80wYTIbbHg0Er6455aEA3OgiR0vJo9MHIV7VDldON3tyykPWjBrOZIKkdRPbod7EeXtMzBU4Mo0JfPbxsIqdi2i39kDmJEMUHEAsNpgaEijf8g/s1280/Somnath-Temple-1.jpg', // Example placeholder
//     'https://res.cloudinary.com/kmadmin/image/upload/v1725368328/kiomoi/Ambaji_temple_4871.jpg', // Example placeholder
//     'https://www.yourvacationtrip.com/wp-content/uploads/2023/06/kalika-mata-temple-pavagadh.png', // Example placeholder
//     'https://hindupost.in/wp-content/uploads/2021/06/chinna-tirupati.png', // Example placeholder
//   ];

//   useEffect(() => {
//     const intervalId = setInterval(() => {
//       setCurrentImageIndex((prevIndex) => 
//         (prevIndex + 1) % templeImages.length
//       );
//     }, 5000); // Change image every 5 seconds

//     return () => clearInterval(intervalId); // Cleanup on component unmount
//   }, [templeImages.length]); // Re-run if templeImages array changes

//   const bannerStyle = {
//     backgroundImage: `url(${templeImages[currentImageIndex]})`,
//     backgroundSize: 'cover',
//     backgroundPosition: 'center',
//     transition: 'background-image 1s ease-in-out', // Smooth transition
//     minHeight: '500px', // Ensure banner has height to show image
//     display: 'flex',
//     alignItems: 'center',
//     color: 'white', // Ensure text is visible over images
//     textShadow: '2px 2px 4px rgba(0,0,0,0.7)', // Add shadow for readability
//   };

//   return (
//     <section className="hero-banner" style={bannerStyle}>
//       <div className="container">
//         <h1 className="fade-in">{title}</h1>
//         <p className="fade-in" style={{ animationDelay: '0.2s' }}>{subtitle}</p>
//         {ctaText && (
//           <button className="btn btn-primary fade-in" style={{ animationDelay: '0.4s' }}>
//             {ctaText}
//           </button>
//         )}
//       </div>
//     </section>
//   );
// };

// export default HeroBanner;
import React, { useState, useEffect } from 'react';

const HeroBanner = ({ title, subtitle, ctaText }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Replace these with actual image URLs of temples
  const templeImages = [
    'https://arkeonews.net/wp-content/uploads/2022/05/Dwarkadish-temple-min-scaled.jpeg',
    'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjJxrlHvml5kkhvUs8p0B5D7SzrygUvmtFXPhQA96J65mOET-OTH5pU59ry6u4hGVoQbfdZAayAil6g80wYTIbbHg0Er6455aEA3OgiR0vJo9MHIV7VDldON3tyykPWjBrOZIKkdRPbod7EeXtMzBU4Mo0JfPbxsIqdi2i39kDmJEMUHEAsNpgaEijf8g/s1280/Somnath-Temple-1.jpg',
    'https://res.cloudinary.com/kmadmin/image/upload/v1725368328/kiomoi/Ambaji_temple_4871.jpg',
    'https://www.yourvacationtrip.com/wp-content/uploads/2023/06/kalika-mata-temple-pavagadh.png',
    'https://hindupost.in/wp-content/uploads/2021/06/chinna-tirupati.png',
  ];

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % templeImages.length
      );
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(intervalId);
  }, [templeImages.length]);

  return (
    <section className="hero-banner">
      <div className="image-slider-container">
        <div 
          className="image-wrapper"
          style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
        >
          {templeImages.map((imageUrl, index) => (
            <div 
              key={index}
              className="slide-image" 
              style={{ backgroundImage: `url(${imageUrl})` }} 
            />
          ))}
        </div>
      </div>
      <div className="container content-overlay">
        <h1 className="fade-in">{title}</h1>
        <p className="fade-in" style={{ animationDelay: '0.2s' }}>{subtitle}</p>
        {ctaText && (
          <button className="btn btn-primary fade-in" style={{ animationDelay: '0.4s' }}>
            {ctaText}
          </button>
        )}
      </div>
    </section>
  );
};

export default HeroBanner;