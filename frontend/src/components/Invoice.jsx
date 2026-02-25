import React, { useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { useReactToPrint } from 'react-to-print';
import { FaPrint, FaArrowLeft, FaDownload, FaEnvelope, FaGlobe, FaPhoneAlt } from 'react-icons/fa';

const Invoice = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const invoiceRef = useRef();
    
    const order = location.state?.order;

    const handlePrint = useReactToPrint({
        content: () => invoiceRef.current,
        documentTitle: `Invoice_${order?._id.slice(-6).toUpperCase()}`,
    });

    if (!order) {
        return <div className="min-h-screen flex items-center justify-center font-bold text-xl">Order data not found!</div>;
    }

    return (
        <div className="min-h-screen bg-zinc-100 py-12 px-4 font-sans antialiased">
            <div className="max-w-4xl mx-auto">
                {/* Control Panel */}
                <div className="flex justify-between items-center mb-8 no-print">
                    <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-zinc-500 hover:text-black font-bold transition-all">
                        <FaArrowLeft /> Back to Dashboard
                    </button>
                    <button onClick={handlePrint} className="flex items-center gap-2 bg-[#E5430B] text-white px-8 py-3 rounded-md font-bold shadow-lg hover:bg-black transition-all active:scale-95">
                        <FaDownload /> Download Official Invoice
                    </button>
                </div>

                {/* Invoice Body */}
                <div ref={invoiceRef} className="bg-white shadow-2xl rounded-none relative overflow-hidden border-t-[12px] border-[#E5430B]">
                    
                    {/* Top Accent Decoration */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-zinc-50 rounded-bl-full -mr-10 -mt-10 z-0"></div>

                    <div className="p-12 relative z-10">
                        {/* Header */}
                        <div className="flex justify-between items-start mb-16">
                            <div>
                                <h1 className="text-6xl font-black text-zinc-900 tracking-tighter mb-2">INVOICE</h1>
                                <div className="flex items-center gap-3">
                                    <span className="bg-zinc-900 text-white px-3 py-1 text-[10px] font-black tracking-widest uppercase">Verified Order</span>
                                    <p className="text-zinc-400 font-bold text-sm uppercase tracking-wider">#{order._id.slice(-8).toUpperCase()}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <h2 className="text-3xl font-black text-zinc-900 leading-none mb-2">eShop<span className="text-[#E5430B]">.</span></h2>
                                <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Premium Quality Retail</p>
                            </div>
                        </div>

                        {/* Info Section */}
                        <div className="grid grid-cols-12 gap-8 mb-16 border-y border-zinc-100 py-10">
                            <div className="col-span-4">
                                <h3 className="text-[10px] font-black uppercase text-zinc-400 mb-4 tracking-widest">Client Information</h3>
                                <p className="text-lg font-black text-zinc-900 mb-1">{order.shippingAddress.fullName}</p>
                                <p className="text-zinc-500 text-sm leading-relaxed">
                                    {order.shippingAddress.address}<br />
                                    {order.shippingAddress.city} - {order.shippingAddress.postalCode}<br />
                                    <span className="font-bold text-zinc-800">Phone: {order.shippingAddress.phone}</span>
                                </p>
                            </div>
                            <div className="col-span-4 border-l border-zinc-100 pl-8">
                                <h3 className="text-[10px] font-black uppercase text-zinc-400 mb-4 tracking-widest">Payment & Date</h3>
                                <p className="text-sm font-bold text-zinc-800 mb-1">Date: {new Date(order.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                                <p className="text-sm font-bold text-zinc-800">Method: {order.paymentMethod}</p>
                                <div className={`mt-3 inline-block px-3 py-1 rounded text-[10px] font-black uppercase ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                    Status: {order.status}
                                </div>
                            </div>
                            <div className="col-span-4 flex flex-col items-end">
                                <div className="p-2 bg-zinc-50 border border-zinc-100 rounded-lg">
                                    <QRCodeSVG value={`https://eshop.com/verify/${order._id}`} size={70} />
                                </div>
                                <p className="text-[9px] text-zinc-400 mt-2 font-bold uppercase tracking-tighter">Scan for digital copy</p>
                            </div>
                        </div>

                        {/* Table */}
                        <div className="mb-12">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b-2 border-zinc-900 text-[11px] font-black uppercase tracking-widest text-zinc-400">
                                        <th className="pb-4">Description</th>
                                        <th className="pb-4 text-center">Qty</th>
                                        <th className="pb-4 text-right">Unit Price</th>
                                        <th className="pb-4 text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-100">
                                    {order.items.map((item, index) => (
                                        <tr key={index}>
                                            <td className="py-6">
                                                <p className="font-black text-zinc-900 text-base">{item.name}</p>
                                                <p className="text-xs text-zinc-400">Product SKU: {item._id?.slice(-5) || 'ES-001'}</p>
                                            </td>
                                            <td className="py-6 text-center font-bold text-zinc-600">{item.qty}</td>
                                            <td className="py-6 text-right font-bold text-zinc-600">৳{item.price.toLocaleString()}</td>
                                            <td className="py-6 text-right font-black text-zinc-900">৳{(item.qty * item.price).toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Totals */}
                        <div className="flex justify-between items-end">
                            <div className="max-w-[300px]">
                                <h4 className="text-[10px] font-black uppercase text-zinc-400 mb-2 tracking-widest">Notes & Terms</h4>
                                <p className="text-[10px] text-zinc-400 leading-relaxed italic">
                                    * Please keep this invoice for any warranty claims.<br />
                                    * 7-day return policy applies to all non-perishable items.<br />
                                    * This is a system-generated document, no signature required.
                                </p>
                            </div>
                            <div className="w-full max-w-[280px]">
                                <div className="flex justify-between py-2 text-zinc-500 font-bold">
                                    <span className="text-xs uppercase tracking-widest">Subtotal</span>
                                    <span>৳{order.totalAmount.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between py-2 text-zinc-500 font-bold">
                                    <span className="text-xs uppercase tracking-widest">Vat (0%)</span>
                                    <span>৳0.00</span>
                                </div>
                                <div className="flex justify-between py-4 border-t-2 border-zinc-900 mt-2">
                                    <span className="text-sm font-black uppercase tracking-[3px]">Total</span>
                                    <span className="text-3xl font-black text-[#E5430B]">৳{order.totalAmount.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>

                        {/* Corporate Footer */}
                        <div className="mt-24 pt-10 border-t border-zinc-100 flex justify-between items-center">
                            <div className="flex gap-6">
                                <span className="flex items-center gap-1.5 text-[10px] font-black text-zinc-400 uppercase tracking-widest"><FaGlobe /> eshop.com</span>
                                <span className="flex items-center gap-1.5 text-[10px] font-black text-zinc-400 uppercase tracking-widest"><FaEnvelope /> info@eshop.com</span>
                                <span className="flex items-center gap-1.5 text-[10px] font-black text-zinc-400 uppercase tracking-widest"><FaPhoneAlt /> +880 1234 567</span>
                            </div>
                            <div className="text-right">
                                <div className="mb-2 h-12 w-32 ml-auto border-b border-zinc-200 flex items-end justify-center">
                                    <span className="text-[10px] italic text-zinc-300 mb-1 font-serif uppercase tracking-widest">Verified Digital Seal</span>
                                </div>
                                <p className="text-[9px] font-black uppercase text-zinc-900 tracking-widest">Authorized eShop System</p>
                            </div>
                        </div>
                    </div>

                    {/* Branding Bar */}
                    <div className="h-2 w-full bg-[#E5430B]"></div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{__html: `
                @media print {
                    @page { margin: 0; }
                    body { background: white; }
                    .no-print { display: none; }
                    .shadow-2xl { box-shadow: none !important; }
                }
            `}} />
        </div>
    );
};

export default Invoice;