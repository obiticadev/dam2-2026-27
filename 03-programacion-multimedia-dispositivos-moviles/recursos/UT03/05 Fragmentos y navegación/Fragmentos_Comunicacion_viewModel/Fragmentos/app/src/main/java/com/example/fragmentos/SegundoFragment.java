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


public class SegundoFragment extends Fragment {

    public SegundoFragment() {
        // Required empty public constructor
    }
    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater,
                             @Nullable ViewGroup container,
                             @Nullable Bundle savedInstanceState) {
        return inflater.inflate(R.layout.fragment_segundo, container, false);
    }

    @Override
    public void onViewCreated(@NonNull View view, @Nullable Bundle savedInstanceState) {
        super.onViewCreated(view, savedInstanceState);



        TextView tvMensaje = view.findViewById(R.id.segundoTexto);

        FiltroViewModel viewModel = new ViewModelProvider(requireActivity()).get(FiltroViewModel.class);
        viewModel.getTexto().observe(getViewLifecycleOwner(), texto -> {
            if (texto != null && !texto.isEmpty()) {
                tvMensaje.setText(texto);
            }
        });


/*
        getParentFragmentManager().setFragmentResultListener(
                "request_clave",
                getViewLifecycleOwner(),
                (requestKey, bundle) -> {
                    String texto = bundle.getString("mensaje");
                    // Usar el dato recibido
                    TextView tvMensaje = view.findViewById(R.id.segundoTexto);
                    tvMensaje.setText(texto);
                }
        );*/



    }
}