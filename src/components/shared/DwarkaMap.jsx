import React from 'react';

const DwarkaMap = () => {
  const mapContainerStyle = {
    width: '100%',
    height: '500px', // Adjust height as needed
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e0e0e0', // Light background for the map container
    borderRadius: '8px',
    overflow: 'hidden', // Ensures the image respects border-radius
    boxShadow: 'var(--shadow-md)', // Using your existing shadow variable
  };

  const imageStyle = {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain', // Ensures the image scales nicely within the container
    borderRadius: '8px', // Match container border-radius
  };

  return (
    <div className="dwarka-map">
      <div style={mapContainerStyle}>
        <img
          src="https://media.discordapp.net/attachments/1183204961012357291/1210870959828373575/Maps_of_India_-_Map_of_Dwarka_City.png?ex=65ec2e5d&is=65d9b95d&hm=2711681284d72370783f2a1705ec4a088927063467664c3c391219b66f2178ee&=&format=webp&quality=lossless&width=1342&height=1006" // URL of the generated image
          alt="Temporary Map of Dwarka"
          style={imageStyle}
        />
      </div>
      <p className="text-center" style={{ marginTop: 'var(--space-md)', fontSize: '0.9em', color: 'var(--dark-text)' }}>
        (Temporary representation of Dwarka location)
      </p>
    </div>
  );
};

export default DwarkaMap;