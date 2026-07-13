import os
import tempfile
import unittest

from sama_app import SistemaSAMA


class SistemaSAMATest(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.db_path = os.path.join(self.temp_dir.name, "sama_teste.db")
        self.sistema = SistemaSAMA(self.db_path)

    def tearDown(self):
        self.temp_dir.cleanup()

    def test_cadastro_e_resumo(self):
        self.sistema.adicionar_produtor(
            nome="João da Silva",
            cpf_cnpj="12345678900",
            endereco="Rua A, 10",
            telefone="17999990000",
            cultura="Milho",
        )
        self.sistema.adicionar_demanda(
            produtor_id=1,
            categoria="Visita técnica",
            descricao="Solicita orientação sobre manejo do solo",
            prioridade="Alta",
        )

        resumo = self.sistema.obter_resumo()

        self.assertEqual(resumo["produtores"], 1)
        self.assertEqual(resumo["demandas_total"], 1)
        self.assertEqual(resumo["demandas_pendentes"], 1)
        self.assertEqual(resumo["demandas_atendidas"], 0)


if __name__ == "__main__":
    unittest.main()
