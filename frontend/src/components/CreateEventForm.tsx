import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Upload, Calendar as CalendarIcon, MapPin, DollarSign, Ticket, Info, CheckCircle2, Paperclip } from 'lucide-react';
import { cn } from '../lib/utils';
import { Event } from '../data/mockData';

interface CreateEventFormProps {
  onClose: () => void;
  onSave?: (event: any) => void;
  initialData?: any;
  isUpdate?: boolean;
}

export default function CreateEventForm({ onClose, onSave, initialData, isUpdate = false }: CreateEventFormProps) {
  const [loading, setLoading] = useState(false);
  const [attachmentFiles, setAttachmentFiles] = useState<File[]>([]);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>(initialData?.image || '');
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = ['Music', 'Tech', 'Workshop', 'Social', 'Design', 'Other'];

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (ev) => setImagePreview(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const newErrors: Record<string, string> = {};
    if (!formData.get('title')) newErrors.title = 'Title is required';
    if (!formData.get('description')) newErrors.description = 'Description is required';
    if (!formData.get('venue')) newErrors.venue = 'Venue is required';
    if (!formData.get('date')) newErrors.date = 'Date is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      const newEvent: any = {
        id: initialData?.id || `evt-${Date.now()}`,
        title: formData.get('title') as string,
        description: formData.get('description') as string,
        venue: formData.get('venue') as string,
        date: `${formData.get('date')}T${formData.get('time') || '18:00'}`,
        time: formData.get('time') as string || '18:00',
        category: formData.get('category') as string,
        price: Number(formData.get('price')) || 0,
        capacity: Number(formData.get('capacity')) || 100,
        totalTickets: Number(formData.get('capacity')) || 100,
        ticketsLeft: Number(formData.get('capacity')) || 100,
        image: imagePreview || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800',
        imageFile: selectedImage,
        attachment: attachmentFiles[0] || null,
        organizer: 'Sarah Mitchell',
        status: 'Active',
        location: formData.get('venue') as string,
        tags: [],
        sold: 0,
        revenue: 0,
      };
      onSave?.(newEvent);
      setTimeout(() => onClose(), 1500);
    }, 1200);
  };

  if (success) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center p-12 text-center">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6"><CheckCircle2 className="w-10 h-10" /></div>
        <h2 className="text-3xl font-black text-slate-900 mb-2">{isUpdate ? 'Event Updated!' : 'Event Created!'}</h2>
        <p className="text-slate-500 font-bold">{isUpdate ? 'Your changes are now live.' : 'Your event is being pulsed to the world.'}</p>
      </motion.div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">{isUpdate ? 'Edit Event' : 'Create New Event'}</h2>
          <p className="text-slate-500 font-bold text-sm">{isUpdate ? 'Refine your experience details.' : 'Fill in the details to launch your experience.'}</p>
        </div>
        <button onClick={onClose} className="p-3 bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-900 rounded-2xl transition-all"><X className="w-6 h-6" /></button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Event Title</label>
              <input name="title" defaultValue={initialData?.title} type="text" placeholder="e.g. Neon Symphony 2024"
                className={cn("w-full px-6 py-4 bg-slate-50 border-2 rounded-2xl focus:ring-0 focus:border-primary transition-all font-bold placeholder:text-slate-300", errors.title ? "border-red-200 bg-red-50" : "border-slate-100")} />
              {errors.title && <p className="text-[10px] font-black text-red-500 uppercase tracking-widest ml-2">{errors.title}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Description</label>
              <textarea name="description" defaultValue={initialData?.description} rows={4} placeholder="Tell the world about your event..."
                className={cn("w-full px-6 py-4 bg-slate-50 border-2 rounded-2xl focus:ring-0 focus:border-primary transition-all font-bold placeholder:text-slate-300 resize-none", errors.description ? "border-red-200 bg-red-50" : "border-slate-100")}></textarea>
              {errors.description && <p className="text-[10px] font-black text-red-500 uppercase tracking-widest ml-2">{errors.description}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Category</label>
                <select name="category" defaultValue={initialData?.category || categories[0]}
                  className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-0 focus:border-primary transition-all font-bold">
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Event Date</label>
                <div className="relative">
                  <CalendarIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                  <input name="date" type="date" defaultValue={initialData?.date ? new Date(initialData.date).toISOString().split('T')[0] : ''}
                    className={cn("w-full pl-16 pr-6 py-4 bg-slate-50 border-2 rounded-2xl focus:ring-0 focus:border-primary transition-all font-bold", errors.date ? "border-red-200 bg-red-50" : "border-slate-100")} />
                </div>
                {errors.date && <p className="text-[10px] font-black text-red-500 uppercase tracking-widest ml-2">{errors.date}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Event Time</label>
              <input name="time" type="time" defaultValue={initialData?.date ? new Date(initialData.date).toISOString().slice(11,16) : (initialData?.time || '18:00')}
                className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-0 focus:border-primary transition-all font-bold" />
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Venue / Location</label>
              <div className="relative">
                <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input name="venue" defaultValue={initialData?.venue} type="text" placeholder="Street name, City, Country"
                  className={cn("w-full pl-16 pr-6 py-4 bg-slate-50 border-2 rounded-2xl focus:ring-0 focus:border-primary transition-all font-bold placeholder:text-slate-300", errors.venue ? "border-red-200 bg-red-50" : "border-slate-100")} />
              </div>
              {errors.venue && <p className="text-[10px] font-black text-red-500 uppercase tracking-widest ml-2">{errors.venue}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Ticket Price ($)</label>
                <div className="relative">
                  <DollarSign className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input name="price" defaultValue={typeof initialData?.price === 'number' ? initialData.price : 0} type="number" inputMode="numeric" style={{MozAppearance: 'textfield'}} min="0" placeholder="0.00"
                    className="w-full pl-16 pr-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-0 focus:border-primary transition-all font-bold placeholder:text-slate-300" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Total Capacity</label>
                <div className="relative">
                  <Ticket className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input name="capacity" defaultValue={initialData?.capacity} type="number" inputMode="numeric" style={{MozAppearance: 'textfield'}} min="1" placeholder="500"
                    className="w-full pl-16 pr-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-0 focus:border-primary transition-all font-bold placeholder:text-slate-300" />
                </div>
              </div>
            </div>

            {/* Image Upload with preview */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Event Image</label>
              <label className="border-2 border-dashed border-slate-200 rounded-[32px] p-8 bg-slate-50 hover:bg-slate-100 transition-all cursor-pointer flex flex-col items-center justify-center text-center group relative overflow-hidden min-h-[140px]">
                <input name="image" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                {imagePreview ? (
                  <>
                    <img src={imagePreview} className="absolute inset-0 w-full h-full object-cover opacity-40" />
                    <div className="relative z-10">
                      <Upload className="w-6 h-6 mx-auto mb-2 text-slate-600" />
                      <p className="text-sm font-bold text-slate-900">Change image</p>
                    </div>
                  </>
                ) : (
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:scale-110 transition-all shadow-sm mb-4 mx-auto"><Upload className="w-6 h-6" /></div>
                    <p className="text-sm font-bold text-slate-900 mb-1">Click to upload image</p>
                    <p className="text-xs text-slate-500 font-medium">PNG, JPG or WEBP up to 5MB</p>
                  </div>
                )}
              </label>
            </div>
          </div>
        </div>

        {/* Attachments */}
        <div className="space-y-4">
          <div>
            <label className="text-xs font-black uppercase tracking-widest text-slate-400 block mb-1">Event Attachments</label>
            <p className="text-xs text-slate-400 font-medium">Upload schedules, maps, or any event materials (PDF, DOCX, ZIP — max 10 MB each)</p>
          </div>
          <div className="border-2 border-dashed border-slate-200 rounded-[32px] p-8 bg-slate-50 hover:bg-slate-100 transition-all cursor-pointer flex flex-col items-center justify-center text-center group"
            onClick={() => document.getElementById('attachment-input')?.click()}>
            <input name="attachment" id="attachment-input" type="file" multiple accept=".pdf,.doc,.docx,.zip,.xlsx,.ppt,.pptx" className="hidden"
              onChange={e => {
                const newFiles = Array.from(e.target.files || []);
                setAttachmentFiles(prev => { const existing = prev.map(f => f.name); return [...prev, ...newFiles.filter(f => !existing.includes(f.name))]; });
                e.target.value = '';
              }} />
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:scale-110 transition-all shadow-sm mb-4"><Paperclip className="w-6 h-6" /></div>
            <p className="text-sm font-bold text-slate-900 mb-1">Click to attach files</p>
            <p className="text-xs text-slate-500 font-medium">PDF, DOCX, XLSX, PPTX, ZIP up to 10 MB</p>
          </div>
          {attachmentFiles.length > 0 && (
            <div className="space-y-2">
              {attachmentFiles.map((file, i) => (
                <div key={i} className="flex items-center justify-between bg-white border border-slate-100 rounded-2xl px-5 py-3 shadow-sm">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0"><Paperclip className="w-4 h-4 text-primary" /></div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">{file.name}</p>
                      <p className="text-xs text-slate-400 font-medium">{(file.size / 1024).toFixed(0)} KB</p>
                    </div>
                  </div>
                  <button type="button" onClick={() => setAttachmentFiles(prev => prev.filter((_, idx) => idx !== i))}
                    className="p-1.5 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all flex-shrink-0 ml-3 text-slate-400"><X className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-10 flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-slate-100">
          <div className="flex items-center gap-3 text-slate-400 font-bold text-xs"><Info className="w-4 h-4" /><span>Updates can be made after publishing in the edit console.</span></div>
          <div className="flex gap-4 w-full sm:w-auto">
            <button type="button" onClick={onClose} className="flex-1 sm:flex-none px-10 py-4 border-2 border-slate-200 text-slate-900 font-black rounded-2xl hover:bg-slate-50 transition-all">Cancel</button>
            <button type="submit" disabled={loading}
              className="flex-1 sm:flex-none px-10 py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:shadow-2xl hover:brightness-110 transition-all active:scale-95 flex items-center justify-center gap-2 min-w-[200px]">
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <>{isUpdate ? 'Update Event' : 'Publish Event'} <CheckCircle2 className="w-5 h-5" /></>}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
