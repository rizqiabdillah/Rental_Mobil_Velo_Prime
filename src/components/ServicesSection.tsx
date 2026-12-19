import React from 'react';
import {
  KeyRound,
  UserCheck,
  Clock,
  CalendarDays,
  CalendarRange,
  Building2,
  Plane,
  Route,
} from 'lucide-react';
import { services, type ServiceItem } from '../data/services';
import './ServicesSection.css';

const ICON_MAP: Record<ServiceItem['iconName'], React.ReactNode> = {
  KeyRound: <KeyRound size={24} />,
  UserCheck: <UserCheck size={24} />,
  Clock: <Clock size={24} />,
  CalendarDays: <CalendarDays size={24} />,
  CalendarRange: <CalendarRange size={24} />,
  Building2: <Building2 size={24} />,
  Plane: <Plane size={24} />,
  Route: <Route size={24} />,
};

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="section section-alt">
      <div className="container">
        <div className="section-header center">
          <span className="section-eyebrow">Our Services</span>
          <h2 className="section-title">Flexible Rental Solutions.</h2>
          <p className="section-subtitle">
            Beragam pilihan layanan rental mobil yang dirancang untuk menyesuaikan kebutuhan
            mobilitas pribadi, keluarga, maupun perusahaan Anda.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article key={service.id} className="service-card">
              <div className="service-icon">{ICON_MAP[service.iconName]}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-subtitle">{service.subtitle}</p>
              <p className="service-desc">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
