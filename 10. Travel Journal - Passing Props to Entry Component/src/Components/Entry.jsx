export function Entry(props) {
    return (
        <article className="journal-entry">
            <div className="main-image-container">
                <img className="main-image" src={props.img.src} alt={props.img.alt}/>
            </div>
            
            <div className="info-container">
                <img className="marker" src="/src/images/marker.png" alt="map marker icon"/>
                <span className="country">{props.country}</span>
                <a href={props.googleMapsLink} >View on Google maps</a>
                <h2 className="entry-title">{props.resortName}</h2>
                <p className="trip-dates">{props.tripDate}</p>
                <p className="entry-text">{props.entryText}</p>
            </div>
        </article>
    )
}