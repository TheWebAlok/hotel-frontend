import React from "react";
import "./Services.css";
import { 
  FaConciergeBell, 
  FaWifi, 
  FaSwimmer, 
  FaUtensils, 
  FaParking, 
  FaBus, 
  FaDumbbell, 
  FaCocktail 
} from "react-icons/fa";

export default function Services() {
  return (
    <section id="services" className="services">
      <h2>Our Services</h2>
      <div className="service-cards">
        <div className="service-card">
          <FaConciergeBell className="service-icon" />
          <h3>24/7 Room Service</h3>
          <p>We provide round-the-clock room service for your convenience.</p>
        </div>
        <div className="service-card">
          <FaWifi className="service-icon" />
          <h3>Free Wi-Fi</h3>
          <p>High-speed internet available in all rooms and public areas.</p>
        </div>
        <div className="service-card">
          <FaSwimmer className="service-icon" />
          <h3>Spa & Wellness</h3>
          <p>Relax and rejuvenate in our spa and wellness facilities.</p>
        </div>
        <div className="service-card">
          <FaDumbbell className="service-icon" />
          <h3>Fitness Center</h3>
          <p>Fully equipped gym for your fitness and health needs.</p>
        </div><div className="service-card">
          <FaDumbbell className="service-icon" />
          <h3>Fitness Center</h3>
          <p>Fully equipped gym for your fitness and health needs.</p>
        </div>
        <div className="service-card">
          <FaUtensils className="service-icon" />
          <h3>Restaurant & Bar</h3>
          <p>Enjoy delicious meals and drinks at our in-house restaurant.</p>
        </div>
        <div className="service-card">
          <FaParking className="service-icon" />
          <h3>Parking Facility</h3>
          <p>Safe and secure parking available for all guests.</p>
        </div>
        <div className="service-card">
          <FaBus className="service-icon" />
          <h3>Airport Shuttle</h3>
          <p>Convenient shuttle service to and from the airport.</p>
        </div>
        <div className="service-card">
          <FaDumbbell className="service-icon" />
          <h3>Fitness Center</h3>
          <p>Fully equipped gym for your fitness and health needs.</p>
        </div>
        <div className="service-card">
          <FaCocktail className="service-icon" />
          <h3>Lounge & Bar</h3>
          <p>Relax with a drink in our stylish lounge and bar area.</p>
        </div>
      </div>
    </section>
  );
}
