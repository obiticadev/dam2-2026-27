package com.example.fragmentos;

import android.os.Bundle;

import androidx.fragment.app.Fragment;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.TextView;
import android.widget.Toast;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.lifecycle.ViewModelProvider;


public class InicioFragment extends Fragment {

    public InicioFragment() {
        // Required empty public constructor
    }
    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater,
                             @Nullable ViewGroup container,
                             @Nullable Bundle savedInstanceState) {
        return inflater.inflate(R.layout.fragment_inicio, container, false);
    }

    @Override
    public void onViewCreated(@NonNull View view, @Nullable Bundle savedInstanceState) {
        super.onViewCreated(view, savedInstanceState);

        TextView tvMensaje = view.findViewById(R.id.tvMensaje);
        Button btnAccion = view.findViewById(R.id.btnAccion);

        btnAccion.setOnClickListener(v -> {
            tvMensaje.setText("¡Botón pulsado!");
            Toast.makeText(requireContext(), "Acción ejecutada", Toast.LENGTH_SHORT).show();

           /* Bundle result = new Bundle();
            result.putString("mensaje", "Hola desde FragmentInicio");
            getParentFragmentManager().setFragmentResult("request_clave", result);
*/
            // En CategoriasFragment.java
            FiltroViewModel viewModel = new ViewModelProvider(requireActivity()).get(FiltroViewModel.class);
            viewModel.setTexto("Hola desde InicioFragment");






        });
    }
}