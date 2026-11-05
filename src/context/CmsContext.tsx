/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useCallback } from 'react';
import { CMSContentData, DEFAULT_CMS_DATA } from '../data/defaultContent.ts';

export interface BlockedDateInfo {
  dateKey: string;
  isFullDay: boolean;
  blockedSlots?: string[];
  slots?: string[];
}

export interface AppointmentPayload {
  firstName: string;
  lastName?: string;
  email?: string;
  phone: string;
  date: string;
  dateKey?: string;
  slot: string;
  style?: string;
  size?: string;
  placement?: string;
  colorMode?: string;
  estimatedPrice?: string;
  message?: string;
  subscribeNews?: boolean;
}

export interface AppointmentResponse {
  success: boolean;
  ticketCode: string;
  whatsappUrl?: string;
  message: string;
}

export interface LeadPayload {
  name: string;
  phone: string;
  email?: string;
  style?: string;
  size?: string;
  placement?: string;
  preferredDate?: string;
  ideaDetails?: string;
  type?: string;
}

export interface LeadResponse {
  success: boolean;
  message: string;
  whatsappUrl?: string;
}

interface CmsContextValue {
  cmsData: CMSContentData;
  isLoading: boolean;
  isFallback: boolean;
  blockedDates: BlockedDateInfo[];
  bookedSlots: string[];
  availableHours: string[];
  submitAppointment: (payload: AppointmentPayload) => Promise<AppointmentResponse>;
  submitLead: (payload: LeadPayload) => Promise<LeadResponse>;
  refreshContent: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | undefined>(undefined);

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cmsData] = useState<CMSContentData>(DEFAULT_CMS_DATA);
  const isLoading = false;
  const isFallback = false;
  const blockedDates: BlockedDateInfo[] = [];
  const bookedSlots: string[] = [];
  const availableHours: string[] = [
    '11:00 AM',
    '12:30 PM',
    '2:00 PM',
    '3:30 PM',
    '5:00 PM',
    '6:30 PM',
    '8:00 PM',
  ];

  const submitAppointment = useCallback(async (payload: AppointmentPayload): Promise<AppointmentResponse> => {
    const ticketCode = `#TK-${Date.now().toString().slice(-4)}`;
    const cleanStudioNumber = (cmsData.studio.whatsapp || cmsData.studio.phone || '56956295010').replace(/\D/g, '') || '56956295010';
    const artistName = cmsData.studio.artist || 'Darian';
    
    const waText = encodeURIComponent(
      `¡Hola ${artistName}! 👋 Acabo de solicitar una cita desde tu página web:\n\n` +
      `🎫 *Ticket:* ${ticketCode}\n` +
      `👤 *Cliente:* ${payload.firstName} ${payload.lastName || ''}`.trim() + `\n` +
      (payload.style ? `🎨 *Estilo:* ${payload.style}\n` : '') +
      (payload.placement ? `📍 *Zona del cuerpo:* ${payload.placement}\n` : '') +
      (payload.size ? `📏 *Tamaño:* ${payload.size}\n` : '') +
      (payload.date && payload.date !== 'A coordinar' ? `📅 *Fecha deseada:* ${payload.date}\n` : `📅 *Fecha:* Flexible / A coordinar\n`) +
      (payload.email ? `📧 *Email:* ${payload.email}\n` : '') +
      (payload.message ? `💡 *Idea / Detalles:* ${payload.message}\n` : '') +
      `\nQuedo atento a tu respuesta para confirmar disponibilidad en tu estudio. ¡Muchas gracias!`
    );

    const whatsappUrl = `https://wa.me/${cleanStudioNumber}?text=${waText}`;

    return {
      success: true,
      ticketCode,
      whatsappUrl,
      message: 'Cita solicitada exitosamente.',
    };
  }, [cmsData]);

  const submitLead = useCallback(async (payload: LeadPayload): Promise<LeadResponse> => {
    const cleanStudioNumber = (cmsData.studio.whatsapp || cmsData.studio.phone || '56956295010').replace(/\D/g, '') || '56956295010';
    const artistName = cmsData.studio.artist || 'Darian';
    const waText = encodeURIComponent(
      `¡Hola ${artistName}! 👋 Me comunico desde tu página web para cotizar una pieza:\n\n` +
      `👤 *Nombre:* ${payload.name}\n` +
      (payload.style ? `🎨 *Estilo:* ${payload.style}\n` : '') +
      (payload.size ? `📏 *Tamaño:* ${payload.size}\n` : '') +
      (payload.placement ? `📍 *Zona:* ${payload.placement}\n` : '') +
      (payload.preferredDate ? `📅 *Fecha aproximada:* ${payload.preferredDate}\n` : '') +
      (payload.email ? `📧 *Email:* ${payload.email}\n` : '') +
      (payload.ideaDetails ? `💡 *Detalles:* ${payload.ideaDetails}\n` : '') +
      `\n¿Podrías darme un valor estimado? ¡Muchas gracias!`
    );

    return {
      success: true,
      message: 'Consulta enviada correctamente.',
      whatsappUrl: `https://wa.me/${cleanStudioNumber}?text=${waText}`,
    };
  }, [cmsData]);

  const refreshContent = useCallback(async () => {
    // Pure static - no-op
  }, []);

  return (
    <CmsContext.Provider
      value={{
        cmsData,
        isLoading,
        isFallback,
        blockedDates,
        bookedSlots,
        availableHours,
        submitAppointment,
        submitLead,
        refreshContent,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
};

export const useCmsData = (): CmsContextValue => {
  const context = useContext(CmsContext);
  if (!context) {
    throw new Error('useCmsData must be used within a CmsProvider');
  }
  return context;
};
