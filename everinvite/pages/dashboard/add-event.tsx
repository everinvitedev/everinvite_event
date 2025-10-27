'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import assest from '@/json/assest';
import { AutoAwesome, ExpandMore, Add, CloudUpload, Close, CalendarToday, LocationOn, AttachMoney, Delete, HelpOutline, PersonAdd, Edit, Person } from '@mui/icons-material';
import Datepickersection from '@/ui/Datepicker/Datepickersection';
import CalendarIconNew from '@/ui/Icons/CalendarIconNew';
import dayjs from 'dayjs';
import moment from 'moment-timezone';
import { useDebounce } from '@/hooks/utils/useDebounce';
import { useGoogleLocDetails, useGetLatLongOfAddress } from '@/hooks/react-query/react-hooks/googleApis.hooks';
import Location from '@/ui/Icons/Location';
import CustomiseIcon from "@/ui/Icons/CustomiseIcon";
import EventDetailsIcon from "@/ui/Icons/EventDetailsIcon";
import SettingsIcon from "@/ui/Icons/SettingsIcon";
import AddGuestIcon from "@/ui/Icons/AddGuestIcon";
import ReviewSendIcon from "@/ui/Icons/ReviewSendIcon";
import BackArrowIocn from "@/ui/Icons/BackArrowIocn";
import AddGuestSidebar from "@/components/event-registration/add-guest-sidebar";
import AddGuestModal from "@/components/event-registration/add-guest-modal";
import GuestListPreview from "@/components/event-registration/guest-list-preview";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import UserIcon from "@/ui/Icons/UserIcon";
import MailIcon from "@/ui/Icons/MailIcon";
import CallIcon from "@/ui/Icons/CallIcon";
import { handleKeyPress, handlePhonePaste } from "@/lib/functions/_helpers.lib";
import {
  Button, TextField, Card, CardContent, Box, Typography, Container,
  Accordion, AccordionSummary, AccordionDetails, Tabs, Tab,
  IconButton, Select, MenuItem, FormControl, InputLabel, Divider, Checkbox, FormControlLabel,
  Chip, Avatar, List, ListItem, ListItemText, ListItemSecondaryAction,
  Stepper, Step, StepLabel, Stack, Grid, ListItemButton, ListItemIcon, Skeleton,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { insertEventSchema, type InsertEvent, type CustomQuestion } from '../../shared/validation';
import { toast } from 'sonner';
import { useMutation } from '@tanstack/react-query';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from './theme';
import { useAddEventRegistration } from "@/hooks/react-query/react-hooks/eventRegistration.hooks";
import { EventRegistrationData } from "@/interface/eventRegistration.interfaces";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import CloseIconModal from "@/ui/Icons/CloseIconModal";
import { GreetingsWrapStyled } from "@/styles/StyledComponents/GreetingsWrapStyled";
// import { apiRequest, queryClient } from '@/lib/queryClient';

// Guest interface
interface Guest {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

export default function CreateEvent() {
  const router = useRouter();
  const { userData } = useAppSelector((state) => state.userSlice);
  const [activeTab, setActiveTab] = useState(0);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [expandedPanel, setExpandedPanel] = useState<string | false>(false);
  const [customQuestions, setCustomQuestions] = useState<CustomQuestion[]>([]);
  const [touchedQuestions, setTouchedQuestions] = useState<Set<number>>(new Set());
  const [ticketType, setTicketType] = useState<'paid' | 'free' | 'donation'>('free');
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false);

  // Guest management state
  const [guests, setGuests] = useState<Guest[]>([]);
  const [isAddGuestModalOpen, setIsAddGuestModalOpen] = useState(false);
  const [isEditGuestModalOpen, setIsEditGuestModalOpen] = useState(false);
  const [isDeleteGuestModalOpen, setIsDeleteGuestModalOpen] = useState(false);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const [deletingGuestId, setDeletingGuestId] = useState<string | null>(null);
  const [guestFormData, setGuestFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [showGuestList, setShowGuestList] = useState(false);
  const [guestModalType, setGuestModalType] = useState<string>('');
  const [isWarningModalOpen, setIsWarningModalOpen] = useState(false);
  
  // Location autocomplete state
  const [userGivenAddress, setUserGivenAddress] = useState("");
  const [userSelectedAddress, setUserSelectedAddress] = useState("");
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const debounceValue = useDebounce(userGivenAddress, 500);

  const { data: addressList, isLoading: isLoadingAddresses } = useGoogleLocDetails(debounceValue);
  const { data: latLongDetails } = useGetLatLongOfAddress(userSelectedAddress);

  const { control, handleSubmit, formState: { errors }, watch, setValue } = useForm<InsertEvent>({
    resolver: yupResolver(insertEventSchema),
    defaultValues: {
      title: '',
      summary: '',
      imageUrl: '',
      eventDate: '',
      startTime: '',
      endTime: '',
      location: '',
      ticketType: 'free',
      ticketName: '',
      ticketPrice: '',
      ticketAvailable: undefined,
      absorbFees: 0,
      salesStartDate: '',
      salesStartTime: '',
      salesEndDate: '',
      salesEndTime: '',
      showSalesDates: 0,
      ticketDescription: '',
      organizerName: '',
      organizerEmail: '',
      customQuestions: [],
    },
  });


  const addEventRegistrationMutation = useAddEventRegistration();

  const onSubmit = (data: InsertEvent) => {
    console.log(data, customQuestions, imageFile, "all data");

    // Prepare multipart form data for API
    const formData = new FormData();
    if (userData?._id) {
      formData.append('user_id', userData._id);
    }
    formData.append('event_title', data.title || '');
    formData.append('event_summary', data.summary || '');
    formData.append('event_date', data.eventDate || '');
    formData.append('event_startTime', data.startTime || '');
    formData.append('event_endTime', data.endTime || '');
    formData.append('event_location', data.location || '');
    formData.append('ticketType', data.ticketType || '');
    if (data.ticketName) formData.append('ticketName', data.ticketName);
    if (data.ticketPrice) formData.append('ticketPrice', data.ticketPrice);
    if (data.ticketAvailable !== undefined && data.ticketAvailable !== null) formData.append('ticketAvailable', String(data.ticketAvailable));
    if (typeof data.absorbFees !== 'undefined') formData.append('absorbFees', String(data.absorbFees));
    if (data.salesStartDate) formData.append('salesStartDate', data.salesStartDate);
    if (data.salesStartTime) formData.append('salesStartTime', data.salesStartTime);
    if (data.salesEndDate) formData.append('salesEndDate', data.salesEndDate);
    if (data.salesEndTime) formData.append('salesEndTime', data.salesEndTime);
    if (typeof data.showSalesDates !== 'undefined') formData.append('showSalesDates', String(data.showSalesDates));
    if (data.ticketDescription) formData.append('ticketDescription', data.ticketDescription);
    formData.append('organizerName', data.organizerName || '');
    formData.append('organizerEmail', data.organizerEmail || '');
    if (customQuestions && customQuestions.length > 0) {
      formData.append('customQuestions', JSON.stringify(customQuestions));
    }
    if (imageFile) {
      formData.append('image', imageFile);
    }

    // Add guest data
    if (guests && guests.length > 0) {
      formData.append('guests', JSON.stringify(guests));
    }
    formData.append('showGuestList', String(showGuestList ? 1 : 0));

    addEventRegistrationMutation.mutate(formData, {
      onSuccess: (response) => {
        toast.success('Event Created!', {
          description: 'Your event has been published successfully.',
        });
        router.push('/dashboard/registrations');
      },
      onError: (error) => {
        toast.error('Error', {
          description: 'Failed to create event. Please try again.',
        });
      }
    });
  };
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePanelChange = (panel: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
    setExpandedPanel(isExpanded ? panel : false);
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview('');
  };

  const addQuestion = () => {
    const newQuestion: CustomQuestion = {
      question: '',
      type: 'radio',
      options: ['', ''],
    };
    const updatedQuestions = [...customQuestions, newQuestion];
    setCustomQuestions(updatedQuestions);
    setValue('customQuestions', updatedQuestions);
  };

  const removeQuestion = (index: number) => {
    const updatedQuestions = customQuestions.filter((_, i) => i !== index);
    setCustomQuestions(updatedQuestions);
    setValue('customQuestions', updatedQuestions);
    // Reset touched state for all questions since indices have shifted
    setTouchedQuestions(new Set());
  };

  const updateQuestion = (index: number, field: keyof CustomQuestion, value: any) => {
    const updatedQuestions = [...customQuestions];
    updatedQuestions[index] = { ...updatedQuestions[index], [field]: value };
    setCustomQuestions(updatedQuestions);
    setValue('customQuestions', updatedQuestions);
  };

  const markQuestionTouched = (index: number) => {
    setTouchedQuestions(prev => new Set(prev).add(index));
  };

  // Guest management functions
  const handleAddGuest = () => {
    if (!guestFormData.name.trim() || !guestFormData.email.trim()) {
      toast.error('Please fill in name and email fields');
      return;
    }

    // Check for duplicate email
    const emailExists = guests.some(guest => guest.email.toLowerCase() === guestFormData.email.toLowerCase());
    if (emailExists) {
      toast.error('A guest with this email already exists');
      return;
    }

    const newGuest: Guest = {
      id: Date.now().toString(),
      name: guestFormData.name.trim(),
      email: guestFormData.email.trim(),
      phone: guestFormData.phone.trim() || undefined
    };

    setGuests(prev => [...prev, newGuest]);
    setGuestFormData({ name: '', email: '', phone: '' });
    setIsAddGuestModalOpen(false);
    toast.success('Guest added successfully');
  };

  const handleEditGuest = (guest: Guest) => {
    setEditingGuest(guest);
    setGuestFormData({
      name: guest.name,
      email: guest.email,
      phone: guest.phone || ''
    });
    setIsEditGuestModalOpen(true);
  };

  const handleUpdateGuest = () => {
    if (!guestFormData.name.trim() || !guestFormData.email.trim()) {
      toast.error('Please fill in name and email fields');
      return;
    }

    // Check for duplicate email (excluding current guest)
    const emailExists = guests.some(guest =>
      guest.email.toLowerCase() === guestFormData.email.toLowerCase() &&
      guest.id !== editingGuest?.id
    );
    if (emailExists) {
      toast.error('A guest with this email already exists');
      return;
    }

    if (editingGuest) {
      setGuests(prev => prev.map(guest =>
        guest.id === editingGuest.id
          ? { ...guest, name: guestFormData.name.trim(), email: guestFormData.email.trim(), phone: guestFormData.phone.trim() || undefined }
          : guest
      ));
      setGuestFormData({ name: '', email: '', phone: '' });
      setEditingGuest(null);
      setIsEditGuestModalOpen(false);
      toast.success('Guest updated successfully');
    }
  };

  const handleDeleteGuest = (guestId: string) => {
    setDeletingGuestId(guestId);
    setIsDeleteGuestModalOpen(true);
  };

  const confirmDeleteGuest = () => {
    if (deletingGuestId) {
      setGuests(prev => prev.filter(guest => guest.id !== deletingGuestId));
      toast.success('Recipient removed successfully');
      setIsDeleteGuestModalOpen(false);
      setDeletingGuestId(null);
    }
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteGuestModalOpen(false);
    setDeletingGuestId(null);
  };

  const handleCloseGuestModal = () => {
    setIsAddGuestModalOpen(false);
    setIsEditGuestModalOpen(false);
    setEditingGuest(null);
    setGuestFormData({ name: '', email: '', phone: '' });
  };

  const handleOpenGuestModal = (modalType: string) => {
    setGuestModalType(modalType);
    setIsAddGuestModalOpen(true);
  };

  const handleCloseAddGuestModal = () => {
    setIsAddGuestModalOpen(false);
    setGuestModalType('');
  };

  const handleAddGuestsFromModal = (newGuests: Array<{ name: string; email: string; phone?: string }>) => {
    const guestsWithIds = newGuests.map(guest => ({
      id: Date.now().toString() + Math.random().toString(36),
      name: guest.name,
      email: guest.email,
      phone: guest.phone
    }));
    setGuests(prev => [...prev, ...guestsWithIds]);
    handleCloseAddGuestModal();
  };

  const handleAddSingleGuest = (guest: { name: string; email: string; phone?: string }) => {
    const newGuest: Guest = {
      id: Date.now().toString(),
      name: guest.name,
      email: guest.email,
      phone: guest.phone
    };
    setGuests(prev => [...prev, newGuest]);
  };

  const hasFormData = () => {
    const values = watch();
    // Check if any form field has data
    const hasBasicData = !!(
      values.title ||
      values.summary ||
      values.eventDate ||
      values.startTime ||
      values.endTime ||
      values.location ||
      values.ticketName ||
      values.ticketPrice ||
      values.ticketAvailable ||
      values.salesStartDate ||
      values.salesStartTime ||
      values.salesEndDate ||
      values.salesEndTime ||
      values.ticketDescription ||
      values.organizerName ||
      values.organizerEmail
    );

    // Check if image, guests, or custom questions exist
    const hasAdditionalData = !!(
      imageFile ||
      guests.length > 0 ||
      customQuestions.length > 0
    );

    return hasBasicData || hasAdditionalData;
  };

  const warningModalHandler = () => {
    if (hasFormData()) {
      setIsWarningModalOpen(!isWarningModalOpen);
    } else {
      // No data entered, navigate directly
      router.push('/dashboard/registrations');
    }
  };

  const handleBackToDashboard = () => {
    setIsWarningModalOpen(false);
    router.push('/dashboard/registrations');
  };

  // Location handlers
  const getUserGivenAddress = (_address: string) => {
    setUserGivenAddress(_address);
    setUserSelectedAddress("");
    setValue('location', _address);
    setShowLocationDropdown(true);
  };

  const userSelectedAddressHandler = (_selectedAddress: string) => {
    setUserSelectedAddress(_selectedAddress);
    setUserGivenAddress("");
    setValue('location', _selectedAddress);
    setShowLocationDropdown(false);
  };

  // Update location with lat/long when address is selected
  useEffect(() => {
    const { lat, lng } = latLongDetails || {};
    if (!!userSelectedAddress && !!lat && !!lng) {
      // Store the location with coordinates for backend if needed
      setValue('location', userSelectedAddress);
    }
  }, [latLongDetails, userSelectedAddress]);

  // Show dropdown when addresses are loaded
  useEffect(() => {
    if (addressList && addressList.length > 0 && debounceValue) {
      setShowLocationDropdown(true);
    }
  }, [addressList, debounceValue]);

  const addOption = (questionIndex: number) => {
    const updatedQuestions = [...customQuestions];
    if (!updatedQuestions[questionIndex].options) {
      updatedQuestions[questionIndex].options = [];
    }
    updatedQuestions[questionIndex].options!.push('');
    setCustomQuestions(updatedQuestions);
    setValue('customQuestions', updatedQuestions);
  };

  const updateOption = (questionIndex: number, optionIndex: number, value: string) => {
    const updatedQuestions = [...customQuestions];
    if (updatedQuestions[questionIndex].options) {
      updatedQuestions[questionIndex].options![optionIndex] = value;
      setCustomQuestions(updatedQuestions);
      setValue('customQuestions', updatedQuestions);
    }
  };

  const removeOption = (questionIndex: number, optionIndex: number) => {
    const updatedQuestions = [...customQuestions];
    if (updatedQuestions[questionIndex].options && updatedQuestions[questionIndex].options!.length > 2) {
      updatedQuestions[questionIndex].options = updatedQuestions[questionIndex].options!.filter((_, i) => i !== optionIndex);
      setCustomQuestions(updatedQuestions);
      setValue('customQuestions', updatedQuestions);
    }
  };

  const formValues = watch();
  const isFormValid = formValues.title && formValues.summary && formValues.eventDate &&
    formValues.startTime && formValues.endTime && formValues.location &&
    formValues.organizerName && formValues.organizerEmail;

  // Define the stepper menu items
  const eventMenu = [
    {
      name: "Event Details",
      icon: <EventDetailsIcon />,
    },
    {
      name: "Add Guest",
      icon: <AddGuestIcon />,
    },
    {
      name: "Preview & Publish",
      icon: <ReviewSendIcon />,
    }
  ];

  return (
    //  <ThemeProvider theme={theme}>
    <GreetingsWrapStyled>
      <Box className="greetingsWrapper">
        <Box className="greetingHeadTop" sx={{ paddingTop: '40px' }}>
          <Button
            className="crossIcon"
            onClick={warningModalHandler}
          >
            <Close />
          </Button>
          <Box
            className="greetingsMenuUl"
            sx={{
              display: 'flex',
              justifyContent: 'space-around',
              width: '100%',
              pt: 1,
            }}
          >
            <Stepper
              activeStep={activeTab}
              alternativeLabel
              connector={null}
              sx={{
                justifyContent: 'flex-start',
                '& .MuiStepConnector-root': { display: 'none' },
              }}
            >


              {eventMenu.map((item, index) => {
                const isDisabled = (index > 0 && !isFormValid) || (index === 2 && guests.length === 0);
                return (
                  <Step
                    key={`event_${index + 1}`}
                    onClick={() => {
                      if (!isDisabled) {
                        setActiveTab(index);
                      }
                    }}
                    sx={{
                      cursor: isDisabled ? 'not-allowed' : 'pointer',
                      opacity: isDisabled ? 0.5 : 1,
                      pointerEvents: isDisabled ? 'none' : 'auto',
                    }}
                  >
                    <StepLabel 
                      icon={item?.icon}
                      sx={{
                        '& .MuiStepLabel-label': {
                          color: isDisabled ? 'text.disabled' : 'inherit'
                        }
                      }}
                    >
                      {item?.name}
                    </StepLabel>
                  </Step>
                );
              })}
            </Stepper>
          </Box>
        </Box>

        <Box 
          className="greetingOuterSec"
          sx={{
            background: activeTab === 0 
              ? 'linear-gradient(135deg, #E5F2F2 0%, #D0E8E8 50%, #C8E4E4 100%)'
              : '#E5F2F2',
            minHeight: 'calc(100vh - 80px)',
            paddingTop: '10px',
            paddingBottom: '20px',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: activeTab === 0 
                ? `url("data:image/svg+xml,%3Csvg width='400' height='400' xmlns='http://www.w3.org/2000/svg'%3E%3C!-- Colorful Circles --%3E%3Ccircle cx='50' cy='50' r='15' fill='%2300A693' opacity='0.25'/%3E%3Ccircle cx='180' cy='80' r='20' fill='%23FF6B9D' opacity='0.2'/%3E%3Ccircle cx='300' cy='60' r='12' fill='%23FFC947' opacity='0.25'/%3E%3Ccircle cx='120' cy='180' r='18' fill='%2300A693' opacity='0.2'/%3E%3Ccircle cx='280' cy='200' r='14' fill='%2366C2FF' opacity='0.25'/%3E%3Ccircle cx='50' cy='250' r='10' fill='%23FF6B9D' opacity='0.2'/%3E%3Ccircle cx='350' cy='280' r='16' fill='%2300A693' opacity='0.22'/%3E%3Ccircle cx='200' cy='320' r='13' fill='%23FFC947' opacity='0.2'/%3E%3C!-- Stars --%3E%3Cpolygon points='150,20 155,30 165,30 157,36 160,46 150,40 140,46 143,36 135,30 145,30' fill='%23FFC947' opacity='0.3'/%3E%3Cpolygon points='320,140 324,148 332,148 326,153 328,161 320,156 312,161 314,153 308,148 316,148' fill='%2366C2FF' opacity='0.3'/%3E%3Cpolygon points='80,320 83,326 89,326 84,330 86,336 80,332 74,336 76,330 71,326 77,326' fill='%23FF6B9D' opacity='0.28'/%3E%3C!-- Confetti Rectangles --%3E%3Crect x='240' y='120' width='8' height='20' fill='%23FF6B9D' opacity='0.25' transform='rotate(25 244 130)'/%3E%3Crect x='90' y='140' width='6' height='16' fill='%2300A693' opacity='0.22' transform='rotate(-15 93 148)'/%3E%3Crect x='340' y='350' width='10' height='24' fill='%2366C2FF' opacity='0.2' transform='rotate(40 345 362)'/%3E%3C/svg%3E")`
                : 'none',
              backgroundSize: '400px 400px',
              backgroundRepeat: 'repeat',
              pointerEvents: 'none',
              zIndex: 0
            },
            '&::after': activeTab === 0 ? {
              content: '""',
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '300px',
              height: '300px',
              background: 'radial-gradient(circle, rgba(0,166,147,0.15) 0%, transparent 70%)',
              borderRadius: '50%',
              pointerEvents: 'none',
              zIndex: 0
            } : {}
          }}
        >
          <Container maxWidth={activeTab === 0 ? "md" : "xl"} sx={{ py: 2, px: { xs: 2, sm: 3, md: 4 }, position: 'relative', zIndex: 1 }}>

            {activeTab === 0 && (
              <form onSubmit={handleSubmit(onSubmit)}>
                {/* Image Upload Section */}
                <Card sx={{ mb: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', borderRadius: 2 }} className="shadow-primary">
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h6" sx={{ mb: 3, fontWeight: 500, color: "#001919", fontSize: '16px' }}>Event Image</Typography>
                    {imagePreview ? (
                      <Box sx={{ position: 'relative', borderRadius: 2, overflow: 'hidden', border: 1, borderColor: 'divider' }}>
                        <img src={imagePreview} alt="Preview" style={{ width: '100%', height: 256, objectFit: 'cover' }} />
                        <Button
                          variant="contained"
                          color="error"
                          sx={{ position: 'absolute', top: 16, right: 16 }}
                          onClick={removeImage}
                          data-testid="button-remove-image"
                        >
                          <Close />
                        </Button>
                      </Box>
                    ) : (
                      <Box
                        component="label"
                        htmlFor="image-upload"
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          height: 256,
                          border: 2,
                          borderStyle: 'dashed',
                          borderColor: 'divider',
                          borderRadius: 2,
                          cursor: 'pointer',
                          bgcolor: 'grey.50',
                          '&:hover': { bgcolor: 'grey.100' },
                        }}
                        data-testid="label-image-upload"
                      >
                        <CloudUpload sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                          <Box component="span" sx={{ fontWeight: 600 }}>Click to upload</Box> or drag and drop
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          PNG, JPG or WEBP (MAX. 10MB)
                        </Typography>
                        <input
                          id="image-upload"
                          type="file"
                          hidden
                          accept="image/*"
                          onChange={handleImageChange}
                          data-testid="input-image"
                        />
                      </Box>
                    )}
                  </CardContent>
                </Card>

                {/* Event Title Section - No Accordion */}
                <Card sx={{ mb: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', borderRadius: 2 }} className="shadow-primary">
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h6" sx={{ mb: 3, fontWeight: 500, color: "#001919", fontSize: '16px' }}>Event Title</Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                      <Controller
                        name="title"
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            label="Event Title"
                            placeholder="Enter event title"
                            error={!!errors.title}
                            helperText={errors.title?.message}
                            data-testid="input-title"

                            InputLabelProps={{
                              sx: { fontSize: '15px' }
                            }}
                            InputProps={{
                              sx: {
                                color: '#000',
                                '&::placeholder': {
                                  color: '#000',
                                  opacity: 1,
                                },
                              },
                            }}

                          />
                        )}
                      />
                      <Controller
                        name="summary"
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            multiline
                            rows={3}
                            label="Summary"
                            placeholder="Brief summary (max 140 characters)"
                            inputProps={{ maxLength: 140 }}
                            error={!!errors.summary}
                            helperText={errors.summary?.message || `${field.value?.length || 0}/140 characters`}
                            data-testid="input-summary"
                            InputLabelProps={{
                              sx: { fontSize: '15px' }
                            }}
                            InputProps={{
                              sx: {
                                color: '#000',
                                '&::placeholder': {
                                  color: '#000',
                                  opacity: 1,
                                },
                              },
                            }}
                          />
                        )}
                      />
                    </Box>
                  </CardContent>
                </Card>

                {/* Date and Location Section - Improved Design */}
                <Card sx={{ mb: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', borderRadius: 2, overflow: 'visible' }} className="shadow-primary">
                  {!expandedPanel || expandedPanel !== 'panel2' ? (
                    // Collapsed View
                    <CardContent
                      sx={{
                        p: 4,
                        cursor: 'pointer',
                        '&:hover': { bgcolor: 'action.hover' }
                      }}
                      onClick={() => setExpandedPanel('panel2')}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4, flex: 1 }}>
                          {/* Date and Time */}
                          <Box>
                            <Typography variant="body1" sx={{ fontWeight: 500, mb: 2, color: "#001919" }}>Date and time</Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <CalendarToday sx={{ fontSize: 20, color: 'text.secondary' }} />
                              <Typography variant="body2" color="text.secondary">
                                {formValues.eventDate && formValues.startTime && formValues.endTime ?
                                  `${new Date(formValues.eventDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} - ${formValues.startTime} - ${formValues.endTime}`
                                  : 'Add date and time'}
                              </Typography>
                            </Box>
                          </Box>

                          {/* Location */}
                          <Box>
                            <Typography variant="body1" sx={{ fontWeight: 500, mb: 2, color: "#001919" }}>Location</Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <LocationOn sx={{ fontSize: 20, color: 'text.secondary' }} />
                              <Typography variant="body2" color="text.secondary">
                                {formValues.location || 'Enter a location'}
                              </Typography>
                            </Box>
                          </Box>
                        </Box>
                        <IconButton size="small" sx={{ color: 'primary.main' }}>
                          <Add />
                        </IconButton>
                      </Box>
                    </CardContent>
                  ) : (
                    // Expanded View
                    <CardContent sx={{ p: 4, overflow: 'visible' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                        <Typography variant="h6" sx={{ fontWeight: 500, color: "#001919", fontSize: "16px" }}>Date and location</Typography>
                        <IconButton size="small" onClick={() => setExpandedPanel(false)}>
                          <ExpandMore />
                        </IconButton>
                      </Box>

                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, overflow: 'visible' }}>
                        {/* Date and Time Heading */}
                        <Typography variant="subtitle1" sx={{ fontWeight: 500, color: "#001919", fontSize: "15px" }}>Date and time</Typography>

                        <Controller
                          name="eventDate"
                          control={control}
                          render={({ field }) => (
                            <Box>
                              <Datepickersection
                                laleblName="Event Date"
                                CalendarPropsIcon={CalendarIconNew}
                                label="Select event date"
                                value={field.value ? dayjs(field.value) : null}
                                getSelecteDate={(_date: string) => {
                                  field.onChange(
                                    moment
                                      .tz(_date, Intl.DateTimeFormat().resolvedOptions().timeZone)
                                      .format("YYYY-MM-DD")
                                  );
                                }}
                              />
                              {errors.eventDate && (
                                <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block', fontSize: '0.75rem' }}>
                                  {errors.eventDate?.message}
                                </Typography>
                              )}
                            </Box>
                          )}
                        />

                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                          <Controller
                            name="startTime"
                            control={control}
                            render={({ field }) => (
                              <TextField
                                {...field}
                                fullWidth
                                type="time"
                                label="Start time"
                                InputLabelProps={{ shrink: true }}
                                error={!!errors.startTime}
                                helperText={errors.startTime?.message}
                                data-testid="input-start-time"
                                InputProps={{
                                  sx: {
                                    color: '#000000',
                                    '&::placeholder': {
                                      color: '#000000',
                                      opacity: 1,
                                    },
                                  },
                                }}
                              />
                            )}
                          />
                          <Controller
                            name="endTime"
                            control={control}
                            render={({ field }) => (
                              <TextField
                                {...field}
                                fullWidth
                                type="time"
                                label="End time"
                                InputLabelProps={{ shrink: true }}
                                error={!!errors.endTime}
                                helperText={errors.endTime?.message}
                                data-testid="input-end-time"
                                InputProps={{
                                  sx: {
                                    color: '#000000',
                                    '&::placeholder': {
                                      color: '#000000',
                                      opacity: 1,
                                    },
                                  },
                                }}
                              />
                            )}
                          />
                        </Box>

                        <Divider sx={{ my: 1 }} />

                        {/* Location Heading */}
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: "#001919", fontSize: "15px", mb: 1 }}>Location</Typography>

                        <Controller
                          name="location"
                          control={control}
                          render={({ field }) => (
                            <Box sx={{ position: 'relative', zIndex: 1, mt: -2 }}>
                              <InputFieldCommon
                                value={userSelectedAddress || userGivenAddress || field.value}
                              placeholder="Enter event location"
                                isHeading={false}
                                adorMentIcon={<Location />}
                                onChange={(e) => getUserGivenAddress(e.target.value)}
                              />
                              {errors.location && (
                                <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block', fontSize: '0.75rem' }}>
                                  {errors.location?.message}
                                </Typography>
                              )}
                              {showLocationDropdown && !!debounceValue && (
                                <Box 
                                  sx={{ 
                                    position: 'absolute',
                                    top: 'calc(100% + 4px)',
                                    left: 0,
                                    right: 0,
                                    zIndex: 9999,
                                    bgcolor: 'background.paper',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                    borderRadius: 1,
                                    border: '1px solid #e0e0e0',
                                    maxHeight: '250px',
                                    overflowY: 'auto'
                                  }}
                                  className="dropdown"
                                >
                                  <List sx={{ py: 0 }}>
                                    {!isLoadingAddresses ? (
                                      !!addressList && addressList?.length > 0 ? (
                                        addressList?.map((_address: any, index: number) => (
                                          <ListItem
                                            key={index}
                                            disablePadding
                                          >
                                            <ListItemButton
                                              onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                userSelectedAddressHandler(_address?.description || "");
                                              }}
                                              sx={{
                                                '&:hover': {
                                                  bgcolor: 'action.hover',
                                                }
                                              }}
                                            >
                                              <ListItemIcon sx={{ minWidth: 40 }}>
                                                <Location />
                                              </ListItemIcon>
                                              <ListItemText primary={_address?.description || ""} />
                                            </ListItemButton>
                                          </ListItem>
                                        ))
                                      ) : (
                                        <ListItem disablePadding>
                                          <ListItemButton>
                                            <ListItemText primary="No locations found" />
                                          </ListItemButton>
                                        </ListItem>
                                      )
                                    ) : (
                                      <ListItem>
                                        <Skeleton width="100%" height={40} />
                                      </ListItem>
                                    )}
                                  </List>
                                </Box>
                              )}
                            </Box>
                          )}
                        />
                      </Box>
                    </CardContent>
                  )}
                </Card>

                {/* Custom Questions Section - No Accordion */}
                <Card sx={{ mb: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', borderRadius: 2 }} className="shadow-primary">
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h6" sx={{ mb: 3, fontWeight: 500, color: "#001919", fontSize: '16px' }}>Custom Questions</Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                      <Typography variant="body2" color="text.secondary">
                        Add custom questions for attendees to answer during registration
                      </Typography>

                      {/* {errors.customQuestions && (
                    <Typography variant="body2" color="error">
                      {errors.customQuestions.message || 'Please check your custom questions for errors'}
                    </Typography>
                  )} */}

                      {customQuestions.map((question, qIndex) => (
                        <Card key={qIndex} sx={{ p: 3, bgcolor: 'grey.50' }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                            <Typography variant="subtitle2" fontWeight={500} color="#001919">
                              Question {qIndex + 1}
                            </Typography>
                            <IconButton
                              size="small"
                              onClick={() => removeQuestion(qIndex)}
                              data-testid={`button-remove-question-${qIndex}`}
                            >
                              <Delete fontSize="small" />
                            </IconButton>
                          </Box>

                          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <TextField
                              fullWidth
                              label="Question"
                              placeholder="Enter your question"
                              value={question.question}
                              onChange={(e) => updateQuestion(qIndex, 'question', e.target.value)}
                              onBlur={() => markQuestionTouched(qIndex)}
                              error={touchedQuestions.has(qIndex) && !question.question}
                              helperText={touchedQuestions.has(qIndex) && !question.question ? 'Question is required' : ''}
                              data-testid={`input-question-${qIndex}`}
                              InputProps={{
                                sx: {
                                  color: '#000',
                                  '&::placeholder': {
                                    color: '#000',
                                    opacity: 1,
                                  },
                                },
                              }}
                            />

                            <FormControl fullWidth>
                              <InputLabel>Answer Type</InputLabel>
                              <Select
                                value={question.type}
                                sx={{
                                  color: '#000', // 👈 selected text color
                                  '& .MuiSelect-select': {
                                    color: '#000', // ensures selected value is black
                                  },

                                }}
                                label="Answer Type"
                                onChange={(e) => {
                                  const newType = e.target.value;
                                  updateQuestion(qIndex, 'type', newType);
                                  // Remove options if switching to a type that doesn't need them
                                  if (!['radio', 'checkbox', 'dropdown'].includes(newType)) {
                                    updateQuestion(qIndex, 'options', []);
                                  } else if (!question.options || question.options.length === 0) {
                                    // Add default options if switching to a type that needs them
                                    updateQuestion(qIndex, 'options', ['', '']);
                                  }
                                }}
                                data-testid={`select-type-${qIndex}`}
                              >
                                <MenuItem value="short-answer">Short answer</MenuItem>
                                <MenuItem value="paragraph">Paragraph</MenuItem>
                                <MenuItem value="radio">Single choice</MenuItem>
                                <MenuItem value="checkbox">Checkboxes</MenuItem>
                                <MenuItem value="dropdown">Drop-down</MenuItem>
                                <MenuItem value="date">Date</MenuItem>
                                <MenuItem value="time">Time</MenuItem>
                              </Select>
                            </FormControl>

                            {/* Only show options for types that need them */}
                            {['radio', 'checkbox', 'dropdown'].includes(question.type) && (
                              <>
                                <Divider />

                                <Typography variant="subtitle2" fontWeight={500} color="#000">Options</Typography>

                                {question.options?.map((option, oIndex) => (
                                  <Box key={oIndex} sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                                    <TextField
                                      fullWidth
                                      size="small"
                                      placeholder={`Option ${oIndex + 1}`}
                                      value={option}
                                      onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                                      onBlur={() => markQuestionTouched(qIndex)}
                                      error={touchedQuestions.has(qIndex) && !option}
                                      helperText={touchedQuestions.has(qIndex) && !option ? 'Option cannot be empty' : ''}
                                      data-testid={`input-option-${qIndex}-${oIndex}`}
                                      InputProps={{
                                        sx: {
                                          color: '#000',
                                          '&::placeholder': {
                                            color: '#000',
                                            opacity: 1,
                                          },
                                        },
                                      }}
                                    />
                                    {(question.options?.length || 0) > 2 && (
                                      <IconButton
                                        size="small"
                                        onClick={() => removeOption(qIndex, oIndex)}
                                        data-testid={`button-remove-option-${qIndex}-${oIndex}`}
                                      >
                                        <Close fontSize="small" />
                                      </IconButton>
                                    )}
                                  </Box>
                                ))}

                                <Button
                                  variant="outlined"
                                  size="small"
                                  startIcon={<Add />}
                                  onClick={() => addOption(qIndex)}
                                  sx={{ alignSelf: 'flex-start', fontSize: "14px" }}
                                  data-testid={`button-add-option-${qIndex}`}
                                >
                                  Add Option
                                </Button>
                              </>
                            )}
                          </Box>
                        </Card>
                      ))}

                      <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={addQuestion}
                        sx={{ alignSelf: 'flex-start', fontSize: "14px" }}
                        data-testid="button-add-question"
                      >
                        Add Question
                      </Button>
                    </Box>
                  </CardContent>
                </Card>

                {/* Tickets Section - Improved Design */}
                <Card sx={{ mb: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', borderRadius: 2 }} className="shadow-primary">
                  {!expandedPanel || expandedPanel !== 'panel3' ? (
                    // Collapsed View
                    <CardContent
                      sx={{
                        p: 4,
                        cursor: 'pointer',
                        '&:hover': { bgcolor: 'action.hover' }
                      }}
                      onClick={() => setExpandedPanel('panel3')}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box>
                          <Typography variant="body1" sx={{ fontWeight: 500, mb: 1, color: "#001919" }}>Tickets</Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <AttachMoney sx={{ fontSize: 20, color: 'text.secondary' }} />
                            <Typography variant="body2" color="text.secondary">
                              {ticketType === 'paid' && formValues.ticketPrice ?
                                `Paid - $${formValues.ticketPrice}` :
                                ticketType === 'donation' ? 'Donation' :
                                  formValues.ticketAvailable ? `Free - ${formValues.ticketAvailable} available` :
                                    'Configure ticket settings'}
                            </Typography>
                          </Box>
                        </Box>
                        <IconButton size="small" sx={{ color: 'primary.main' }}>
                          <Add />
                        </IconButton>
                      </Box>
                    </CardContent>
                  ) : (
                    // Expanded View
                    <CardContent sx={{ p: 4 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                        <Typography variant="h6" sx={{ fontWeight: 500, color: "#001919", fontSize: "16px" }}>Tickets</Typography>
                        <IconButton size="small" onClick={() => setExpandedPanel(false)}>
                          <ExpandMore />
                        </IconButton>
                      </Box>

                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                        {/* Ticket Type Tabs */}
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          {/* <Button
                        variant="outlined"
                        disabled
                        data-testid="button-ticket-paid"
                      >
                        Paid
                      </Button> */}
                          <Button
                            variant={ticketType === 'free' ? 'contained' : 'outlined'}
                            onClick={() => {
                              setTicketType('free');
                              setValue('ticketType', 'free');
                            }}
                            data-testid="button-ticket-free"
                          >
                            Free
                          </Button>
                          {/* <Button
                        variant="outlined"
                        disabled
                        data-testid="button-ticket-donation"
                      >
                        Donation
                      </Button> */}
                        </Box>

                        {/* Ticket Name */}
                        <Controller
                          name="ticketName"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              fullWidth
                              label="Name"
                              placeholder="Enter ticket name"
                              error={!!errors.ticketName}
                              helperText={errors.ticketName?.message || `${field.value?.length || 0}/50`}
                              inputProps={{ maxLength: 50 }}
                              data-testid="input-ticket-name"
                              InputLabelProps={{
                                sx: { fontSize: '15px' }
                              }}
                              InputProps={{
                                sx: {
                                  color: '#000',
                                  '&::placeholder': {
                                    color: '#000',
                                    opacity: 1,
                                  },
                                },
                              }}
                            />
                          )}
                        />

                        {/* Available Quantity */}
                        <Controller
                          name="ticketAvailable"
                          control={control}
                          render={({ field: { value, ...field } }) => (
                            <TextField
                              {...field}
                              value={value ?? ''}
                              fullWidth
                              type="number"
                              label="Available quantity"
                              placeholder="100"
                              error={!!errors.ticketAvailable}
                              helperText={errors.ticketAvailable?.message}
                              data-testid="input-tickets"
                              onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                              InputLabelProps={{
                                sx: { fontSize: '15px' }
                              }}
                              InputProps={{
                                sx: {
                                  color: '#000',
                                  '&::placeholder': {
                                    color: '#000',
                                    opacity: 1,
                                  },
                                },
                              }}
                            />
                          )}
                        />

                        {/* Price */}
                        {/* <Controller
                      name="ticketPrice"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          type="number"
                          label="Price"
                          placeholder="0.00"
                          InputProps={{ 
                            startAdornment: <Typography sx={{ mr: 1 }}>$</Typography> 
                          }}
                          error={!!errors.ticketPrice}
                          helperText={errors.ticketPrice?.message}
                          data-testid="input-price"
                          disabled={true}
                        />
                      )}
                    /> */}


                        {/* Sales Date/Time */}
                        <FormControl fullWidth>
                          <InputLabel>When are tickets available?</InputLabel>
                          <Select
                            value="datetime"
                            label="When are tickets available?"
                            data-testid="select-availability"
                            sx={{
                              color: '#000', // 👈 selected text color
                              '& .MuiSelect-select': {
                                color: '#000', // ensures selected value is black
                              }
                            }}
                          >
                            <MenuItem value="datetime">Date & time</MenuItem>
                          </Select>
                        </FormControl>

                        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, alignItems: 'start' }}>
                          <Controller
                            name="salesStartDate"
                            control={control}
                            render={({ field }) => (
                              <Box>
                                <Datepickersection
                                  laleblName="Sales Start Date"
                                  CalendarPropsIcon={CalendarIconNew}
                                  label="Select sales start date"
                                  value={field.value ? dayjs(field.value) : null}
                                  getSelecteDate={(_date: string) => {
                                    field.onChange(
                                      moment
                                        .tz(_date, Intl.DateTimeFormat().resolvedOptions().timeZone)
                                        .format("YYYY-MM-DD")
                                    );
                                  }}
                                />
                                {errors.salesStartDate && (
                                  <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block', fontSize: '0.75rem' }}>
                                    {errors.salesStartDate?.message}
                                  </Typography>
                                )}
                              </Box>
                            )}
                          />
                          <Controller
                            name="salesStartTime"
                            control={control}
                            render={({ field }) => (
                              <Box>
                                <Box className="Input_heading" sx={{ mb: 1 }}>
                                  <Typography variant="body1" sx={{ fontSize: '13px', fontWeight: 400, color: '#000' }}>Start Time</Typography>
                                </Box>
                                <TextField
                                  {...field}
                                  fullWidth
                                  type="time"
                                  placeholder="Select start time"
                                  InputLabelProps={{ shrink: true }}
                                  error={!!errors.salesStartTime}
                                  helperText={errors.salesStartTime?.message}
                                  data-testid="input-sales-start-time"
                                  InputProps={{
                                    sx: {
                                      color: '#000000',
                                      '&::placeholder': {
                                        color: '#000000',
                                        opacity: 1,
                                      },
                                    },
                                  }}
                                  sx={{
                                    '& .MuiInputLabel-root': {
                                      display: 'none'
                                    }
                                  }}
                                />
                              </Box>
                            )}
                          />
                        </Box>

                        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, alignItems: 'start' }}>
                          <Controller
                            name="salesEndDate"
                            control={control}
                            render={({ field }) => (
                              <Box>
                                <Datepickersection
                                  laleblName="Sales End Date"
                                  CalendarPropsIcon={CalendarIconNew}
                                  label="Select sales end date"
                                  value={field.value ? dayjs(field.value) : null}
                                  getSelecteDate={(_date: string) => {
                                    field.onChange(
                                      moment
                                        .tz(_date, Intl.DateTimeFormat().resolvedOptions().timeZone)
                                        .format("YYYY-MM-DD")
                                    );
                                  }}
                                />
                                {errors.salesEndDate && (
                                  <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block', fontSize: '0.75rem' }}>
                                    {errors.salesEndDate?.message}
                                  </Typography>
                                )}
                              </Box>
                            )}
                          />
                          <Controller
                            name="salesEndTime"
                            control={control}
                            render={({ field }) => (
                              <Box>
                                <Box className="Input_heading" sx={{ mb: 1 }}>
                                  <Typography variant="body1" sx={{ fontSize: '13px', fontWeight: 400, color: '#000' }}>End Time</Typography>
                                </Box>
                                <TextField
                                  {...field}
                                  fullWidth
                                  type="time"
                                  placeholder="Select end time"
                                  InputLabelProps={{ shrink: true }}
                                  error={!!errors.salesEndTime}
                                  helperText={errors.salesEndTime?.message}
                                  data-testid="input-sales-end-time"
                                  InputProps={{
                                    sx: {
                                      color: '#000000',
                                      '&::placeholder': {
                                        color: '#000000',
                                        opacity: 1,
                                      },
                                    },
                                  }}
                                  sx={{
                                    '& .MuiInputLabel-root': {
                                      display: 'none'
                                    }
                                  }}
                                />
                              </Box>
                            )}
                          />
                        </Box>

                        {/* Advanced Settings */}
                        <Box>
                          <Button
                            sx={{ fontSize: "14px" }}
                            variant="text"
                            onClick={() => setShowAdvancedSettings(!showAdvancedSettings)}
                            endIcon={<ExpandMore sx={{ transform: showAdvancedSettings ? 'rotate(180deg)' : 'none' }} />}
                            data-testid="button-advanced-settings"
                          >
                            Advanced settings
                          </Button>

                          {showAdvancedSettings && (
                            <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
                              <Controller
                                name="showSalesDates"
                                control={control}
                                render={({ field }) => (
                                  <FormControlLabel
                                    control={
                                      <Checkbox
                                        checked={field.value === 1}
                                        onChange={(e) => field.onChange(e.target.checked ? 1 : 0)}
                                        data-testid="checkbox-show-sales-dates"
                                      />
                                    }
                                    label="Show ticket sale end dates and sale status at checkout"
                                  />
                                )}
                              />

                              <Controller
                                name="ticketDescription"
                                control={control}
                                render={({ field }) => (
                                  <TextField
                                    {...field}
                                    fullWidth
                                    multiline
                                    rows={4}
                                    label="Description"
                                    placeholder="Tell attendees more about this ticket."
                                    error={!!errors.ticketDescription}
                                    helperText={errors.ticketDescription?.message || `${field.value?.length || 0}/2500`}
                                    inputProps={{ maxLength: 2500 }}
                                    data-testid="input-ticket-description"
                                    InputLabelProps={{
                                      sx: { fontSize: '14px' },
                                    }}
                                    InputProps={{
                                      sx: {
                                        color: '#000',
                                        '&::placeholder': {
                                          color: '#000',
                                          opacity: 1,
                                        },
                                      },
                                    }}
                                  />
                                )}
                              />
                            </Box>
                          )}
                        </Box>
                      </Box>
                    </CardContent>
                  )}
                </Card>

                {/* Organizer Section - No Accordion */}
                <Card sx={{ mb: 2 }}>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ mb: 3, fontWeight: 500, color: "#001919", fontSize: '16px' }}>Organizer</Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                      <Controller
                        name="organizerName"
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            label="Organizer Name"
                            placeholder="Enter organizer name"
                            error={!!errors.organizerName}
                            helperText={errors.organizerName?.message}
                            data-testid="input-organizer-name"
                            InputLabelProps={{
                              sx: { fontSize: '14px' },
                            }}
                            InputProps={{
                              sx: {
                                color: '#000',
                                '&::placeholder': {
                                  color: '#000',
                                  opacity: 1,
                                },
                              },
                            }}

                          />
                        )}
                      />
                      <Controller
                        name="organizerEmail"
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            type="email"
                            label="Organizer Email"
                            placeholder="organizer@example.com"
                            error={!!errors.organizerEmail}
                            helperText={errors.organizerEmail?.message}
                            data-testid="input-organizer-email"
                            InputLabelProps={{
                              sx: { fontSize: '14px' },
                            }}
                            InputProps={{
                              sx: {
                                color: '#000',
                                '&::placeholder': {
                                  color: '#000',
                                  opacity: 1,
                                },
                              },
                            }}
                          />
                        )}
                      />
                    </Box>
                  </CardContent>
                </Card>


                <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 2, mt: 4 }}>
                  <Button
                    variant="contained"
                    onClick={() => {
                      if (isFormValid) {
                        setActiveTab(1);
                      }
                    }}
                    sx={{
                      backgroundColor: isFormValid ? 'primary.main' : '#ccc !important',
                      color: isFormValid ? '#fff' : '#666 !important',
                      '&:hover': {
                        backgroundColor: isFormValid ? 'primary.dark' : '#ccc !important',
                      },
                    }}
                    disabled={!isFormValid}
                    data-testid="button-next-add-guest"
                  >
                    Next: Add Guest
                  </Button>
                </Box>
              </form>
            )}

            {activeTab === 1 && (
              <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', lg: 'row' } }}>
                {/* Left Sidebar - Add Guest Options */}
                <Box sx={{ width: { xs: '100%', lg: '457px' }, flexShrink: 0 }}>
                  <AddGuestSidebar
                    guests={guests}
                    onAddGuest={handleAddSingleGuest}
                    showGuestList={showGuestList}
                    onToggleGuestList={setShowGuestList}
                    onOpenModal={handleOpenGuestModal}
                  />
                </Box>

                {/* Right Section - Guest List Preview */}
                <Box sx={{ flex: 1 }}>
                  <GuestListPreview
                    guests={guests}
                    onEditGuest={handleEditGuest}
                    onDeleteGuest={handleDeleteGuest}
                  />

                  {/* Navigation */}
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 2, mt: 2 }}>
                    <IconButton
                      onClick={() => setActiveTab(0)}
                      data-testid="button-back-create"
                      sx={{
                        border: '1px solid',
                        borderColor: 'primary.main',
                        borderRadius: '50%',
                        width: '48px',
                        height: '48px',
                        '&:hover': {
                          backgroundColor: 'primary.light'
                        }
                      }}
                    >
                      <BackArrowIocn />
                    </IconButton>
                    <Button
                      variant="contained"
                      onClick={() => {
                        if (guests.length > 0) {
                          setActiveTab(2);
                        }
                      }}
                      disabled={guests.length === 0}
                      data-testid="button-next-preview"
                      sx={{
                        backgroundColor: guests.length > 0 ? 'primary.main' : '#ccc !important',
                        color: guests.length > 0 ? '#fff' : '#666 !important',
                        '&:hover': {
                          backgroundColor: guests.length > 0 ? 'primary.dark' : '#ccc !important',
                        },
                      }}
                    >
                      Next: Preview & Send
                    </Button>
                  </Box>
                </Box>
              </Box>
            )}

            {activeTab === 2 && (
              <Box>
                <Card sx={{ mb: 3 }}>
                  {imagePreview && (
                    <Box
                      sx={{
                        width: '100%',
                        height: 400,
                        overflow: 'hidden',
                        position: 'relative',
                      }}
                    >
                      <img
                        src={imagePreview}
                        alt="Event"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                      />
                    </Box>
                  )}
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: 3 }} data-testid="text-preview-title">
                      {formValues.title}
                    </Typography>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <CalendarToday sx={{ fontSize: 28, color: 'primary.main' }} />
                        <Box>
                          <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12 }}>
                            Date & Time
                          </Typography>
                          <Typography variant="h6" data-testid="text-preview-date">
                            {formValues.eventDate} • {formValues.startTime} - {formValues.endTime}
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <LocationOn sx={{ fontSize: 28, color: 'primary.main' }} />
                        <Box>
                          <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12 }}>
                            Location
                          </Typography>
                          <Typography variant="h6" data-testid="text-preview-location">
                            {formValues.location}
                          </Typography>
                        </Box>
                      </Box>

                      {formValues.ticketPrice && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <AttachMoney sx={{ fontSize: 28, color: 'primary.main' }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12 }}>
                              Ticket Price
                            </Typography>
                            <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600 }} data-testid="text-preview-price">
                              ${parseFloat(formValues.ticketPrice).toFixed(2)}
                            </Typography>
                          </Box>
                        </Box>
                      )}

                      {formValues.ticketAvailable && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box sx={{
                            width: 28,
                            height: 28,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            bgcolor: 'primary.main',
                            borderRadius: 1,
                            color: 'white',
                            fontWeight: 600,
                            fontSize: 14,
                          }}>
                            {formValues.ticketAvailable}
                          </Box>
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12 }}>
                              Available Tickets
                            </Typography>
                            <Typography variant="h6">
                              {formValues.ticketAvailable} tickets available
                            </Typography>
                          </Box>
                        </Box>
                      )}
                    </Box>

                    <Box sx={{ mb: 4, p: 3, bgcolor: '#FAFBFB', borderRadius: 2, border: '1px solid #E5F2F2' }}>
                      <Typography variant="h6" sx={{ fontSize: 16, fontWeight: 600, mb: 2, color: '#001919' }}>
                        About This Event
                      </Typography>
                      <Typography variant="body1" sx={{ fontSize: 16, lineHeight: 1.8, color: '#4A5568' }} data-testid="text-preview-summary">
                        {formValues.summary}
                      </Typography>
                    </Box>

                    <Box sx={{ p: 3, bgcolor: 'linear-gradient(135deg, #F0F9F8 0%, #E5F2F2 100%)', borderRadius: 2, border: '2px solid', borderColor: 'primary.main' }}>
                      <Typography variant="body2" sx={{ fontSize: 13, fontWeight: 600, mb: 1.5, color: 'primary.main', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Event Organizer
                      </Typography>
                      <Typography variant="h6" sx={{ mb: 0.5, fontWeight: 600, color: '#001919' }}>
                        {formValues.organizerName}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#4A5568' }}>
                        {formValues.organizerEmail}
                      </Typography>
                    </Box>

                    {guests.length > 0 && (
                      <Box sx={{ mt: 4, p: 3, bgcolor: '#FAFBFB', borderRadius: 2, border: '1px solid #E5F2F2' }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                          <Typography variant="h6" sx={{ fontWeight: 600, color: '#001919', fontSize: '18px' }}>
                            Guest List
                          </Typography>
                          <Chip 
                            label={guests.length} 
                            size="small" 
                            sx={{ 
                              bgcolor: 'primary.main', 
                              color: 'white',
                              fontWeight: 600
                            }} 
                          />
                        </Box>
                        <Typography variant="body2" sx={{ mb: 3, color: '#4A5568', display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box component="span" sx={{ 
                            width: 8, 
                            height: 8, 
                            borderRadius: '50%', 
                            bgcolor: showGuestList ? 'success.main' : 'grey.400',
                            display: 'inline-block'
                          }} />
                          Guest list visibility: <strong>{showGuestList ? 'Public' : 'Private'}</strong>
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                          {guests.map((guest) => (
                            <Chip
                              key={guest.id}
                              label={guest.name}
                              variant="outlined"
                              size="medium"
                              sx={{ 
                                borderColor: 'primary.main',
                                color: '#000',
                                fontWeight: 500,
                                fontSize: '14px',
                                '&:hover': {
                                  bgcolor: 'primary.light',
                                  borderColor: 'primary.dark'
                                }
                              }}
                            />
                          ))}
                        </Box>
                      </Box>
                    )}

                    {customQuestions.length > 0 && (
                      <Box sx={{ mt: 4 }}>
                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                          Registration Questions
                        </Typography>
                        {customQuestions.map((question, index) => {
                          const getQuestionTypeLabel = (type: string) => {
                            switch (type) {
                              case 'short-answer': return 'Short answer';
                              case 'paragraph': return 'Paragraph';
                              case 'radio': return 'Single choice';
                              case 'checkbox': return 'Checkboxes';
                              case 'dropdown': return 'Drop-down';
                              case 'date': return 'Date';
                              case 'time': return 'Time';
                              default: return type;
                            }
                          };

                          return (
                            <Box key={index} sx={{ mb: 3, p: 3, bgcolor: 'grey.50', borderRadius: 2 }}>
                              <Typography variant="body1" sx={{ fontWeight: 600, mb: 2 }}>
                                {question.question}
                              </Typography>
                              <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                                {getQuestionTypeLabel(question.type)}
                              </Typography>

                              {/* Show options for types that have them */}
                              {['radio', 'checkbox', 'dropdown'].includes(question.type) && question.options && (
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                  {question.options.map((option, optIndex) => (
                                    <Box key={optIndex} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                      <Box sx={{
                                        width: 16,
                                        height: 16,
                                        border: 1,
                                        borderColor: 'divider',
                                        borderRadius: question.type === 'radio' ? '50%' : '2px',
                                      }} />
                                      <Typography variant="body2">{option}</Typography>
                                    </Box>
                                  ))}
                                </Box>
                              )}

                              {/* Show placeholder for input types */}
                              {question.type === 'short-answer' && (
                                <TextField size="small" fullWidth placeholder="Short answer text" disabled />
                              )}
                              {question.type === 'paragraph' && (
                                <TextField size="small" fullWidth multiline rows={3} placeholder="Long answer text" disabled />
                              )}
                              {question.type === 'date' && (
                                <TextField size="small" type="date" disabled />
                              )}
                              {question.type === 'time' && (
                                <TextField size="small" type="time" disabled />
                              )}
                            </Box>
                          );
                        })}
                      </Box>
                    )}
                  </CardContent>
                </Card>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 2, mt: 2 }}>
                  <IconButton
                    onClick={() => setActiveTab(1)}
                    data-testid="button-back-add-guest"
                    sx={{
                      border: '1px solid',
                      borderColor: 'primary.main',
                      borderRadius: '50%',
                      width: '48px',
                      height: '48px',
                      '&:hover': {
                        backgroundColor: 'primary.light'
                      }
                    }}
                  >
                    <BackArrowIocn />
                  </IconButton>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSubmit(onSubmit)}
                    disabled={addEventRegistrationMutation.isPending}
                    data-testid="button-publish"
                    size="large"
                  >
                    {addEventRegistrationMutation.isPending ? 'Publishing...' : 'Publish Event'}
                  </Button>
                </Box>
              </Box>
            )}

            {/* Add Guest Modal */}
            <AddGuestModal
              open={isAddGuestModalOpen && !!guestModalType}
              modalType={guestModalType}
              onClose={handleCloseAddGuestModal}
              onAddGuests={handleAddGuestsFromModal}
              existingGuests={guests}
            />

            {/* Delete Confirmation Modal */}
            <MuiModalWrapper
              open={isDeleteGuestModalOpen}
              onClose={handleCloseDeleteModal}
              title=""
              isClose
              className="cmnModalStyled cmnwithCloseModal importContact"
            >
              <BtoBModalWrap>
                <Box className="secheadingModal">
                  <Typography variant="h2" className="HeadingModalHd">
                    Are You Sure You Want To Delete?
                  </Typography>
                </Box>

                <Stack
                  direction="column"
                  alignItems="center"
                  className="Btn_Stack gapmarginTop"
                >
                  <CustomButtonPrimary
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={confirmDeleteGuest}
                  >
                    Yes
                  </CustomButtonPrimary>
                  <CustomButtonPrimary
                    variant="text"
                    color="primary"
                    onClick={handleCloseDeleteModal}
                    fullWidth
                  >
                    No
                  </CustomButtonPrimary>
                </Stack>
              </BtoBModalWrap>
            </MuiModalWrapper>

            {/* Edit Guest Modal */}
            <MuiModalWrapper
              open={isEditGuestModalOpen}
              onClose={handleCloseGuestModal}
              title=""
              isClose
              className="cmnModalStyled cmnwithCloseModal importContact"
            >
              <BtoBModalWrap>
                <Box className="secheadingModal">
                  <Typography variant="h2" className="HeadingModalHd">
                    Update Contact
                  </Typography>
                </Box>

                <Grid container spacing={2.5} className="editProfile">
                  <Grid item xs={12} className="editProfileInput">
                    <InputFieldCommon
                      placeholder="Enter name"
                      isHeading
                      headingText="Name*"
                      className="cmnPadding"
                      adorMentIcon={<UserIcon />}
                      value={guestFormData.name}
                      onChange={(e) => setGuestFormData(prev => ({ ...prev, name: e.target.value }))}
                      data-testid="input-edit-guest-name"
                    />
                  </Grid>
                  <Grid item xs={12} className="editProfileInput">
                    <InputFieldCommon
                      placeholder="Enter email address"
                      isHeading
                      headingText="Email Address*"
                      className="cmnPadding"
                      adorMentIcon={<MailIcon />}
                      type="email"
                      value={guestFormData.email}
                      onChange={(e) => setGuestFormData(prev => ({ ...prev, email: e.target.value }))}
                      data-testid="input-edit-guest-email"
                    />
                  </Grid>
                  <Grid item xs={12} className="editProfileInput">
                    <InputFieldCommon
                      placeholder="Enter phone number"
                      isHeading
                      headingText="Phone Number"
                      adorMentIcon={<CallIcon />}
                      className="cmnPadding"
                      value={guestFormData.phone || ''}
                      onChange={(e) => setGuestFormData(prev => ({ ...prev, phone: e.target.value }))}
                      data-testid="input-edit-guest-phone"
                    />
                  </Grid>
                </Grid>

                <Stack
                  direction="column"
                  alignItems="center"
                  className="Btn_Stack gapmarginTop"
                >
                  <CustomButtonPrimary
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={handleUpdateGuest}
                    data-testid="button-update-guest"
                  >
                    Update Contact
                  </CustomButtonPrimary>
                  <CustomButtonPrimary
                    variant="text"
                    color="primary"
                    onClick={handleCloseGuestModal}
                    fullWidth
                    data-testid="button-cancel-edit-guest"
                  >
                    Cancel
                  </CustomButtonPrimary>
                </Stack>
              </BtoBModalWrap>
            </MuiModalWrapper>

            {/* Unsaved Changes Warning Modal */}
            <MuiModalWrapper
              open={isWarningModalOpen}
              onClose={warningModalHandler}
              noHeader
              className="cmnModalStyled greetingsSendModal"
            >
              <BtoBModalWrap className="greetingSent top">
                <Box className="greetingsSentIcon">
                  <Image
                    src={assest?.crossIconRed}
                    width={80}
                    height={80}
                    alt="no image"
                  />
                </Box>
                <Box className="greetingsSentTxt">
                  <Typography variant="h2" className="greetingsSentHead">
                    Unsaved Changes Alert!
                  </Typography>
                  <Typography className="greetingsSentPara">
                    You have unsaved changes on this page. If you leave now, your
                    changes will be lost. Are you sure you want to continue?
                  </Typography>
                </Box>
                <Stack
                  direction="column"
                  alignItems="center"
                  className="Btn_Stack gapmarginTop"
                >
                  <CustomButtonPrimary
                    variant="contained"
                    color="primary"
                    onClick={handleBackToDashboard}
                    fullWidth
                    type="submit"
                    disableRipple
                  >
                    Ok
                  </CustomButtonPrimary>
                  <CustomButtonPrimary
                    variant="text"
                    color="primary"
                    fullWidth
                    onClick={warningModalHandler}
                    disableRipple
                  >
                    Cancel
                  </CustomButtonPrimary>
                </Stack>
              </BtoBModalWrap>
            </MuiModalWrapper>
          </Container>
        </Box>
      </Box>
    </GreetingsWrapStyled>
    // </ThemeProvider>
  );
}
