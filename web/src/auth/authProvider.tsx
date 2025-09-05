import React, {
  createContext,
  useCallback,
  useContext,
  useReducer,
} from 'react';
import { useNavigate } from 'react-router-dom';

const initState = {
  user: null,
  token: '',
  expiresAt: '',
};

export type StateType = {
  token: string;
  expiresAt: string;
};

type Actions = { type: 'LOGIN'; payload: StateType } | { type: 'LOGOUT' };

// Reducer
const AuthReducer = (state: StateType, action: Actions): StateType => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        ...action.payload,
      };
    case 'LOGOUT':
      return {
        ...state,
        ...initState,
      };
    default:
      return state;
  }
};

// AuthReducer Hook
const useAuthReducerType = (initState: StateType) => {
  const [state, dispatch] = useReducer(AuthReducer, initState);
  const navigate = useNavigate();

  const login = useCallback(
    (data: StateType) => {
      dispatch({ type: 'LOGIN', payload: data });
      navigate('/');
    },
    [navigate],
  );
  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' });
  }, []);

  return { state, login, logout };
};

type UseCounterContextType = ReturnType<typeof useAuthReducerType>;

const AuthContext = createContext<UseCounterContextType>({
  state: initState,
  login: () => {},
  logout: () => {},
});

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <AuthContext.Provider value={useAuthReducerType(initState)}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = () => {
  const authContext = useContext(AuthContext);

  if (!authContext) {
    throw new Error('useAuth must be used within a AuthProvider');
  }
  return authContext;
};
