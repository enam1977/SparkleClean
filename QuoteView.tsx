import React from 'react';
import { Quote } from '@/lib/database';

interface QuoteViewProps {
  quote: Quote | null;
}

const QuoteView: React.FC<QuoteViewProps> = ({ quote }) => {
  if (!quote) {
    return <div>No quote selected</div>;
  }

  const PROPERTY_TYPES = [
    { value: "single", label: "Single Family", taxFree: false },
    { value: "townhouse", label: "Townhouse", taxFree: false },
    { value: "apartment", label: "Apartment", taxFree: false },
    { value: "condo", label: "Condominium", taxFree: false },
    { value: "office", label: "Office", taxFree: false },
    { value: "retail", label: "Retail Store", taxFree: false },
    { value: "warehouse", label: "Warehouse", taxFree: false },
    { value: "mosque", label: "Mosque", taxFree: true },
    { value: "school", label: "School", taxFree: true },
    { value: "church", label: "Church", taxFree: true },
  ];

  const ADDITIONAL_SERVICES = [
    { value: "windows", label: "Window Cleaning" },
    { value: "spiders", label: "Spider Nest Removal" },
    { value: "blinds", label: "Blinds & Curtains" },
    { value: "fridge", label: "Inside Refrigerator" },
    { value: "oven", label: "Inside Oven" },
    { value: "carpet", label: "Carpet/Rug Cleaning" },
    { value: "floor", label: "Floor Cleaning" },
  ];

  const propertyTypeLabel = PROPERTY_TYPES.find(p => p.value === quote.property_type)?.label || quote.property_type;

  return (
    <div className="font-family-inter p-5 max-w-4xl mx-auto bg-white">
      {/* Header */}
      <div className="flex justify-between items-start mb-10 pb-5 border-b-4 border-cyan-600">
        <div className="flex-1">
          <div className="w-15 h-15 bg-gradient-to-br from-cyan-600 to-cyan-400 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-4">
            SC
          </div>
          <div className="text-3xl font-bold text-cyan-600 mb-2">SparkleClean Services</div>
          <div className="text-sm text-slate-500 mb-4 italic">Professional Cleaning Excellence</div>
          <div className="text-xs text-slate-600 leading-relaxed">
            <div><strong>📧 Email:</strong> info@sparkleclean.com</div>
            <div><strong>📞 Phone:</strong> (555) 123-CLEAN</div>
            <div><strong>🌐 Website:</strong> www.sparkleclean.com</div>
            <div><strong>📍 Service Areas:</strong> Houston, Dallas, Austin, San Antonio</div>
          </div>
        </div>

        <div className="text-right flex-shrink-0 bg-slate-50 p-5 rounded-lg border-l-4 border-cyan-600">
          <div className="text-2xl font-bold text-cyan-600 mb-2">Quote #{quote.quote_number}</div>
          <div className="text-sm text-slate-500 mb-3">
            Date: {new Date(quote.created_at).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
          <div className="inline-block px-3 py-1.5 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold uppercase tracking-wide">
            {quote.status}
          </div>
        </div>
      </div>

      {/* Customer Information */}
      <div className="mb-8">
        <div className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b-2 border-slate-200 flex items-center">
          <span className="mr-2 text-xl">👤</span>
          Customer Information
        </div>
        <div className="grid grid-cols-2 gap-5 bg-slate-50 p-5 rounded-lg border border-slate-200">
          <div>
            <div className="mb-3">
              <div className="font-semibold text-slate-600 text-xs uppercase tracking-wide mb-1">Customer Name</div>
              <div className="text-slate-800 text-sm">{quote.customer_name}</div>
            </div>
            <div className="mb-3">
              <div className="font-semibold text-slate-600 text-xs uppercase tracking-wide mb-1">Email Address</div>
              <div className="text-slate-800 text-sm">{quote.customer_email}</div>
            </div>
          </div>
          <div>
            <div className="mb-3">
              <div className="font-semibold text-slate-600 text-xs uppercase tracking-wide mb-1">Phone Number</div>
              <div className="text-slate-800 text-sm">{quote.customer_phone || 'Not provided'}</div>
            </div>
            <div className="mb-3">
              <div className="font-semibold text-slate-600 text-xs uppercase tracking-wide mb-1">Service Address</div>
              <div className="text-slate-800 text-sm">{quote.customer_address || 'Not provided'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Details */}
      <div className="mb-8">
        <div className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b-2 border-slate-200 flex items-center">
          <span className="mr-2 text-xl">🏠</span>
          Service Details
        </div>
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="bg-slate-50 p-4 rounded border border-slate-200">
            <div className="font-semibold text-slate-600 text-xs uppercase tracking-wide mb-1">Service Type</div>
            <div className="text-slate-800 text-sm">{quote.service_type}</div>
          </div>
          <div className="bg-slate-50 p-4 rounded border border-slate-200">
            <div className="font-semibold text-slate-600 text-xs uppercase tracking-wide mb-1">Property Type</div>
            <div className="text-slate-800 text-sm">{propertyTypeLabel}</div>
          </div>
          {quote.square_footage && (
            <div className="bg-slate-50 p-4 rounded border border-slate-200">
              <div className="font-semibold text-slate-600 text-xs uppercase tracking-wide mb-1">Square Footage</div>
              <div className="text-slate-800 text-sm">{quote.square_footage.toLocaleString()} sqft</div>
            </div>
          )}
          {quote.bedrooms && (
            <div className="bg-slate-50 p-4 rounded border border-slate-200">
              <div className="font-semibold text-slate-600 text-xs uppercase tracking-wide mb-1">Bedrooms</div>
              <div className="text-slate-800 text-sm">{quote.bedrooms}</div>
            </div>
          )}
          {quote.full_bathrooms && (
            <div className="bg-slate-50 p-4 rounded border border-slate-200">
              <div className="font-semibold text-slate-600 text-xs uppercase tracking-wide mb-1">Full Bathrooms</div>
              <div className="text-slate-800 text-sm">{quote.full_bathrooms}</div>
            </div>
          )}
          {quote.half_bathrooms && (
            <div className="bg-slate-50 p-4 rounded border border-slate-200">
              <div className="font-semibold text-slate-600 text-xs uppercase tracking-wide mb-1">Half Bathrooms</div>
              <div className="text-slate-800 text-sm">{quote.half_bathrooms}</div>
            </div>
          )}
          {quote.other_rooms && (
            <div className="bg-slate-50 p-4 rounded border border-slate-200">
              <div className="font-semibold text-slate-600 text-xs uppercase tracking-wide mb-1">Other Rooms</div>
              <div className="text-slate-800 text-sm">{quote.other_rooms}</div>
            </div>
          )}
        </div>
        
        {quote.additional_services && quote.additional_services.length > 0 && (
          <div className="mt-5">
            <div className="font-semibold text-slate-600 text-xs uppercase tracking-wide mb-2">Additional Services</div>
            <div className="flex flex-wrap gap-2">
              {quote.additional_services.map(service => (
                <span key={service} className="bg-cyan-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  {ADDITIONAL_SERVICES.find(s => s.value === service)?.label || service}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Pricing Summary */}
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-xl border-2 border-cyan-600 mb-8">
        <div className="text-lg font-bold text-slate-800 mb-4 flex items-center">
          <span className="mr-2 text-xl">💰</span>
          Pricing Summary
        </div>
        <div className="bg-white rounded-lg overflow-hidden shadow-sm">
          <table className="w-full">
            <tbody>
              <tr>
                <td className="p-4 border-b border-slate-200">Subtotal</td>
                <td className="p-4 border-b border-slate-200 text-right">${quote.subtotal?.toFixed(2)}</td>
              </tr>
              <tr>
                <td className="p-4 border-b border-slate-200">Tax Amount</td>
                <td className="p-4 border-b border-slate-200 text-right">
                  ${quote.tax_amount?.toFixed(2)}
                  {quote.is_tax_free && (
                    <span className="ml-2 text-green-600 font-bold bg-green-100 px-2 py-1 rounded text-xs">
                      Tax Exempt
                    </span>
                  )}
                </td>
              </tr>
              <tr className="bg-cyan-600 text-white font-bold text-lg">
                <td className="p-5">Grand Total</td>
                <td className="p-5 text-right">${quote.total_amount?.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Notes */}
      {quote.notes && (
        <div className="mb-8 bg-yellow-50 border border-yellow-200 rounded-lg p-5">
          <div className="text-lg font-bold text-slate-800 mb-2 flex items-center">
            <span className="mr-2 text-xl">📝</span>
            Notes
          </div>
          <p className="text-slate-700">{quote.notes}</p>
        </div>
      )}

      {/* Valid Until */}
      {quote.valid_until && (
        <div className="mb-8">
          <div className="text-lg font-bold text-slate-800 mb-2 flex items-center">
            <span className="mr-2 text-xl">⏰</span>
            Quote Validity
          </div>
          <p className="text-slate-700">This quote is valid until: <strong>{new Date(quote.valid_until).toLocaleDateString()}</strong></p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-10 text-center pt-5 border-t-2 border-slate-200 text-slate-500 text-xs">
        Thank you for choosing <span className="text-cyan-600 font-semibold">SparkleClean Services</span>. We look forward to serving you!
      </div>
    </div>
  );
};

export default QuoteView;
