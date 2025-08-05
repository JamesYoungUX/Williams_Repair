import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User,
  UserCredential 
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { auth, db } from './firebase'
import { Customer } from './firestore'

// Register new customer
export const registerCustomer = async (
  email: string, 
  password: string, 
  customerData: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>
): Promise<UserCredential> => {
  try {
    // Create Firebase auth user
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    
    // Create customer document in Firestore
    await setDoc(doc(db, 'customers', userCredential.user.uid), {
      ...customerData,
      email,
      createdAt: new Date(),
      updatedAt: new Date()
    })
    
    return userCredential
  } catch (error) {
    console.error('Error registering customer:', error)
    throw error
  }
}

// Login customer
export const loginCustomer = async (email: string, password: string): Promise<UserCredential> => {
  try {
    return await signInWithEmailAndPassword(auth, email, password)
  } catch (error) {
    console.error('Error logging in customer:', error)
    throw error
  }
}

// Logout customer
export const logoutCustomer = async (): Promise<void> => {
  try {
    await signOut(auth)
  } catch (error) {
    console.error('Error logging out customer:', error)
    throw error
  }
}

// Get current user
export const getCurrentUser = (): User | null => {
  return auth.currentUser
}

// Get customer data from Firestore
export const getCustomerData = async (userId: string): Promise<Customer | null> => {
  try {
    const customerDoc = await getDoc(doc(db, 'customers', userId))
    if (customerDoc.exists()) {
      return { id: customerDoc.id, ...customerDoc.data() } as Customer
    }
    return null
  } catch (error) {
    console.error('Error getting customer data:', error)
    throw error
  }
}

// Listen to auth state changes
export const onAuthStateChange = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback)
} 