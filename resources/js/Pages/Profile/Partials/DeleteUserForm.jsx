import DangerButton from '@/Components/DangerButton';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import Modal from '@/Components/Modal';
import SecondaryButton from '@/Components/SecondaryButton';
import TextInput from '@/Components/TextInput';
import { useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';

export default function DeleteUserForm({ className = '' }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const passwordInput = useRef();

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        password: '',
    });

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deleteUser = (e) => {
        e.preventDefault();

        destroy(route('profile.destroy'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);

        clearErrors();
        reset();
    };

    return (
        <section className={`space-y-6 ${className}`}>
            <header>
                <h2 className="text-lg font-bold text-gray-900 uppercase tracking-tight">
                    Eliminar Cuenta
                </h2>

                <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                    Una vez que tu cuenta sea eliminada, todos sus recursos y datos
                    se borrarán de forma permanente. Antes de proceder,
                    por favor descarga cualquier información que desees conservar.
                </p>
            </header>

            <DangerButton onClick={confirmUserDeletion} className="px-6 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest">
                Eliminar Cuenta
            </DangerButton>

            <Modal show={confirmingUserDeletion} onClose={closeModal}>
                <form onSubmit={deleteUser} className="p-8">
                    <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter">
                        ¿Estás seguro de que quieres eliminar tu cuenta?
                    </h2>

                    <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                        Esta acción es irreversible. Todos tus datos se perderán para siempre.
                        Por favor, ingresa tu contraseña para confirmar que deseas eliminar
                        tu cuenta definitivamente.
                    </p>

                    <div className="mt-6">
                        <InputLabel
                            htmlFor="password"
                            value="Contraseña"
                            className="sr-only"
                        />

                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) =>
                                setData('password', e.target.value)
                            }
                            className="mt-1 block w-full md:w-3/4 rounded-xl border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                            isFocused
                            placeholder="Ingresa tu contraseña para confirmar"
                        />

                        <InputError
                            message={errors.password}
                            className="mt-2"
                        />
                    </div>

                    <div className="mt-8 flex justify-end gap-3">
                        <SecondaryButton onClick={closeModal} className="px-6 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest border-gray-300">
                            Cancelar
                        </SecondaryButton>

                        <DangerButton className="px-6 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-red-100" disabled={processing}>
                            Eliminar Permanentemente
                        </DangerButton>
                    </div>
                </form>
            </Modal>
        </section>
    );
}