import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  doc, 
  getDoc,
  updateDoc,
  serverTimestamp 
} from 'firebase/firestore'
import { db } from './firebase'

// Types for our data
export interface Customer {
  id?: string
  name: string
  email: string
  phone: string
  address?: string
  createdAt: any
  updatedAt: any
}

export interface Booking {
  id?: string
  customerId?: string
  customerName: string
  customerEmail: string
  customerPhone: string
  customerAddress?: string
  serviceType: string
  vehicleType?: string
  make?: string
  model?: string
  year?: string
  description: string
  preferredDate: string
  preferredTime: string
  serviceLocation: string
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled'
  travelChargePaid?: boolean
  totalCost?: number
  createdAt: any
  updatedAt: any
}

export interface ServiceHistory {
  id?: string
  customerId: string
  bookingId: string
  serviceType: string
  description: string
  cost: number
  completedAt: any
  technician?: string
  notes?: string
}

// Customer functions
export const addCustomer = async (customerData: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'customers'), {
      ...customerData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Error adding customer:', error)
    throw error
  }
}

export const getCustomerByEmail = async (email: string) => {
  try {
    const q = query(collection(db, 'customers'), where('email', '==', email))
    const querySnapshot = await getDocs(q)
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0]
      return { id: doc.id, ...doc.data() } as Customer
    }
    return null
  } catch (error) {
    console.error('Error getting customer:', error)
    throw error
  }
}

export const getCustomerById = async (id: string) => {
  try {
    const docRef = doc(db, 'customers', id)
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Customer
    }
    return null
  } catch (error) {
    console.error('Error getting customer by ID:', error)
    throw error
  }
}

// Booking functions
export const addBooking = async (bookingData: Omit<Booking, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'bookings'), {
      ...bookingData,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Error adding booking:', error)
    throw error
  }
}

export const getBookingsByCustomer = async (customerId: string) => {
  try {
    const q = query(
      collection(db, 'bookings'), 
      where('customerId', '==', customerId),
      orderBy('createdAt', 'desc')
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Booking[]
  } catch (error) {
    console.error('Error getting bookings:', error)
    throw error
  }
}

export const updateBookingStatus = async (bookingId: string, status: Booking['status']) => {
  try {
    const docRef = doc(db, 'bookings', bookingId)
    await updateDoc(docRef, {
      status,
      updatedAt: serverTimestamp()
    })
  } catch (error) {
    console.error('Error updating booking status:', error)
    throw error
  }
}

// Service history functions
export const addServiceHistory = async (serviceData: Omit<ServiceHistory, 'id' | 'completedAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'serviceHistory'), {
      ...serviceData,
      completedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Error adding service history:', error)
    throw error
  }
}

export const getServiceHistoryByCustomer = async (customerId: string) => {
  try {
    const q = query(
      collection(db, 'serviceHistory'), 
      where('customerId', '==', customerId),
      orderBy('completedAt', 'desc')
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as ServiceHistory[]
  } catch (error) {
    console.error('Error getting service history:', error)
    throw error
  }
} 